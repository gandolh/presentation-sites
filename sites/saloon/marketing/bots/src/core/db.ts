import type { Appointment, Lead, ScheduledPost, CampaignDraft, OptInStatus } from "./types.ts";

export interface OptOutRecord {
  platform: string;
  contactId: string;
  optedOutAt: string;
}

export interface Db {
  upsertAppointment(a: Appointment): Promise<void>;
  getAppointment(id: string): Promise<Appointment | undefined>;
  listAppointmentsBetween(fromIso: string, toIso: string): Promise<Appointment[]>;
  isCalendarFull(days: number): Promise<boolean>;

  insertLead(l: Lead): Promise<void>;

  enqueuePost(p: ScheduledPost): Promise<void>;
  listDuePosts(nowIso: string): Promise<ScheduledPost[]>;
  updatePost(p: ScheduledPost): Promise<void>;

  insertCampaignDraft(c: CampaignDraft): Promise<void>;

  setOptIn(platform: string, contactId: string, status: OptInStatus): Promise<void>;
  isOptedOut(platform: string, contactId: string): Promise<boolean>;

  purgeExpired(opts: { nowIso: string; appointmentDays: number; enquiryDays: number }): Promise<{
    appointments: number;
    leads: number;
  }>;

  close(): Promise<void>;
}

export function createInMemoryDb(): Db {
  const appointments = new Map<string, Appointment>();
  const leads: Lead[] = [];
  const posts = new Map<string, ScheduledPost>();
  const drafts: CampaignDraft[] = [];
  const optStatus = new Map<string, OptInStatus>();

  const key = (p: string, c: string) => `${p}:${c}`;

  return {
    async upsertAppointment(a) {
      appointments.set(a.id, a);
    },
    async getAppointment(id) {
      return appointments.get(id);
    },
    async listAppointmentsBetween(fromIso, toIso) {
      return [...appointments.values()].filter((a) => a.startsAt >= fromIso && a.startsAt < toIso);
    },
    async isCalendarFull(_days) {
      return false;
    },

    async insertLead(l) {
      leads.push(l);
    },

    async enqueuePost(p) {
      posts.set(p.id, p);
    },
    async listDuePosts(nowIso) {
      return [...posts.values()].filter((p) => p.status === "queued" && p.publishAt <= nowIso);
    },
    async updatePost(p) {
      posts.set(p.id, p);
    },

    async insertCampaignDraft(c) {
      drafts.push(c);
    },

    async setOptIn(platform, contactId, status) {
      optStatus.set(key(platform, contactId), status);
    },
    async isOptedOut(platform, contactId) {
      return optStatus.get(key(platform, contactId)) === "opted_out";
    },

    async purgeExpired({ nowIso, appointmentDays, enquiryDays }) {
      const now = Date.parse(nowIso);
      const cutoff = (days: number) => now - days * 24 * 60 * 60 * 1000;

      let removedAppts = 0;
      for (const [id, a] of appointments) {
        if (Date.parse(a.lastInteractionAt) < cutoff(appointmentDays)) {
          appointments.delete(id);
          removedAppts++;
        }
      }
      const before = leads.length;
      for (let i = leads.length - 1; i >= 0; i--) {
        const lead = leads[i];
        if (lead && Date.parse(lead.createdAt) < cutoff(enquiryDays)) leads.splice(i, 1);
      }
      return { appointments: removedAppts, leads: before - leads.length };
    },

    async close() {
      appointments.clear();
      posts.clear();
      optStatus.clear();
      leads.length = 0;
      drafts.length = 0;
    },
  };
}
