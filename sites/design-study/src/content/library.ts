export type DemoState = "hover" | "focus" | "active";

export type ControlState = "rest" | DemoState | "disabled";

export type FieldState = "rest" | "focus" | "filled" | "error" | "disabled";

export type StateLabel<K extends string> = { key: K; label: string };

export type Tone = "info" | "success" | "error";

export type Progress = { label: string; value: number; max: number; text: string };

export type Plan = {
  name: string;
  monthly: string;
  yearly?: string;
  badge?: string;
  features: string[];
  action: string;
};

export type Library = {
  heading: string;
  sheet: {
    heading: string;
    states: StateLabel<ControlState>[];
    buttons: { name: string; primary: string; secondary: string; quiet: string };
    textField: {
      name: string;
      label: string;
      placeholder: string;
      value: string;
      error: string;
      states: StateLabel<FieldState>[];
    };
    select: { name: string; label: string; options: string[] };
    checkbox: { name: string; label: string };
    radioGroup: { name: string; legend: string; options: string[]; selected: string };
    switch: { name: string; label: string };
    slider: { name: string; label: string; min: number; max: number; value: number };
    tabs: { name: string; items: string[]; selected: string };
    badges: { name: string; badges: string[]; avatars: string[] };
    alerts: { name: string; items: { tone: Tone; text: string }[] };
    progress: { name: string } & Progress;
    dialog: { name: string; title: string; body: string; keep: string; cancel: string };
  };
  screens: {
    heading: string;
    landing: {
      caption: string;
      brand: string;
      nav: string[];
      heading: string;
      sub: string;
      email: { label: string; placeholder: string };
      action: string;
      heroPost: string;
      features: { title: string; text: string }[];
      quote: { text: string; cite: string };
      footer: string;
    };
    pricing: {
      caption: string;
      heading: string;
      periods: string[];
      selected: string;
      plans: Plan[];
      faqs: { question: string; answer: string }[];
    };
    signIn: {
      caption: string;
      heading: string;
      error: string;
      email: string;
      password: string;
      remember: string;
      action: string;
      forgot: string;
    };
    settings: {
      caption: string;
      nav: string[];
      current: string;
      profile: {
        heading: string;
        name: { label: string; value: string };
        email: { label: string; value: string };
        bio: { label: string; value: string };
        action: string;
      };
      notifications: { heading: string; switches: { label: string; on: boolean }[] };
      membership: { heading: string; plan: string; progress: Progress; action: string };
    };
    phone: {
      caption: string;
      appBar: string;
      tabs: string[];
      selected: string;
      posts: string[];
      bottomBar: string[];
      current: string;
    };
  };
};

export const library: Library = {
  heading: "Library",
  sheet: {
    heading: "Components",
    states: [
      { key: "rest", label: "Rest" },
      { key: "hover", label: "Hover" },
      { key: "focus", label: "Focus" },
      { key: "active", label: "Pressed" },
      { key: "disabled", label: "Disabled" },
    ],
    buttons: {
      name: "Buttons",
      primary: "Subscribe",
      secondary: "Read the issue",
      quiet: "Not now",
    },
    textField: {
      name: "Text field",
      label: "Email",
      placeholder: "you@example.com",
      value: "mara@example.com",
      error: "Enter an email address with an @.",
      states: [
        { key: "rest", label: "Rest" },
        { key: "focus", label: "Focus" },
        { key: "filled", label: "Filled" },
        { key: "error", label: "Error" },
        { key: "disabled", label: "Disabled" },
      ],
    },
    select: {
      name: "Select",
      label: "Issue frequency",
      options: ["Weekly", "Fortnightly", "Monthly"],
    },
    checkbox: { name: "Checkbox", label: "Send me the weekly issue" },
    radioGroup: {
      name: "Radio group",
      legend: "Reading size",
      options: ["Small", "Medium", "Large"],
      selected: "Medium",
    },
    switch: { name: "Switch", label: "Reply notifications" },
    slider: { name: "Slider", label: "Text size", min: 14, max: 22, value: 18 },
    tabs: { name: "Tabs", items: ["Latest", "Most read", "Saved"], selected: "Latest" },
    badges: {
      name: "Badges and avatars",
      badges: ["New", "Members", "3"],
      avatars: ["MS", "IM", "TV"],
    },
    alerts: {
      name: "Alerts",
      items: [
        { tone: "info", text: "Your issue is on its way." },
        { tone: "success", text: "Saved to your reading list." },
        { tone: "error", text: "We could not save your settings. Try again." },
      ],
    },
    progress: {
      name: "Progress",
      label: "Issues read this year",
      value: 18,
      max: 24,
      text: "18 of 24",
    },
    dialog: {
      name: "Dialog",
      title: "Cancel your membership?",
      body: "You keep reading until 31 December 2026.",
      keep: "Keep membership",
      cancel: "Cancel membership",
    },
  },
  screens: {
    heading: "Screens",
    landing: {
      caption: "Landing",
      brand: "Ratio",
      nav: ["Journal", "Pricing", "Sign in"],
      heading: "Ratio, every Sunday",
      sub: "Twelve essays a year on making things and getting them wrong first.",
      email: { label: "Email", placeholder: "you@example.com" },
      action: "Subscribe",
      heroPost: "borrowed-light",
      features: [
        { title: "One essay a month", text: "A long read on the first Sunday." },
        { title: "The studio's notes", text: "Sketches, offcuts and what went wrong." },
        { title: "No ads, no tracking", text: "We keep your email and nothing else." },
      ],
      quote: { text: "The only newsletter I read to the end.", cite: "Mara Stan, furniture maker" },
      footer: "Ratio is fictional. Nothing here is for sale.",
    },
    pricing: {
      caption: "Pricing",
      heading: "Plans",
      periods: ["Monthly", "Yearly"],
      selected: "Monthly",
      plans: [
        {
          name: "Reader",
          monthly: "EUR 0",
          features: ["The monthly essay", "The public archive", "One device"],
          action: "Start reading",
        },
        {
          name: "Member",
          monthly: "EUR 6 a month",
          yearly: "EUR 60 a year",
          badge: "Most chosen",
          features: ["Every essay", "The full archive", "The studio's notes"],
          action: "Become a member",
        },
        {
          name: "Studio",
          monthly: "EUR 18 a month",
          yearly: "EUR 180 a year",
          features: ["Five seats", "Shared reading lists", "An invoice each year"],
          action: "Contact us",
        },
      ],
      faqs: [
        {
          question: "Can I cancel any time?",
          answer: "Yes. You keep reading until the period you paid for ends.",
        },
        { question: "Is there a student price?", answer: "Write to us and we will make one." },
        { question: "Do you show ads?", answer: "No." },
      ],
    },
    signIn: {
      caption: "Sign in",
      heading: "Sign in to Ratio",
      error: "That email and password do not match.",
      email: "Email",
      password: "Password",
      remember: "Remember me",
      action: "Sign in",
      forgot: "Forgot your password?",
    },
    settings: {
      caption: "Account settings",
      nav: ["Profile", "Email", "Notifications", "Membership"],
      current: "Profile",
      profile: {
        heading: "Profile",
        name: { label: "Name", value: "Mara Stan" },
        email: { label: "Email", value: "mara@example.com" },
        bio: { label: "Bio", value: "Furniture maker. Reads on Sundays." },
        action: "Save changes",
      },
      notifications: {
        heading: "Notifications",
        switches: [
          { label: "Weekly issue", on: true },
          { label: "Replies to my comments", on: false },
        ],
      },
      membership: {
        heading: "Membership",
        plan: "Member, yearly",
        progress: { label: "Issues read this year", value: 18, max: 24, text: "18 of 24" },
        action: "Cancel membership",
      },
    },
    phone: {
      caption: "Reading list",
      appBar: "Saved",
      tabs: ["Saved", "Read"],
      selected: "Saved",
      posts: ["borrowed-light", "the-weight-of-a-handle", "the-cost-of-a-radius", "reading-a-surface"],
      bottomBar: ["Home", "Search", "Saved", "Account"],
      current: "Saved",
    },
  },
};
