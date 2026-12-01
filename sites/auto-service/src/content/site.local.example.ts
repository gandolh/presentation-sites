import type { SiteOverrides } from "./site";

export const siteOverrides: SiteOverrides = {
  phone: "07XX XXX XXX",
  phoneE164: "40700000000",
  whatsappE164: "40700000000",
  email: "contact@bavauto.ro",
  address: "Str. ... nr. ...",
  postalCode: "210000",

  legal: {
    form: "SRL",
    legalName: "BavAuto Gorj S.R.L.",
    cui: "RO00000000",
    regNumber: "J18/000/2024",
    shareCapital: "200 RON",
    rarAuth: "Autorizație RAR nr. ____",
    dpoEmail: "contact@bavauto.ro",
  },

  social: {
    facebook: "https://facebook.com/...",
    instagram: "https://instagram.com/...",
  },

  geo: {
    lat: 45.0357,
    lng: 23.2748,
  },

  wip: {
    show: true,
    text: "Site în lucru. Pentru programări și oferte, sună-ne sau scrie-ne pe WhatsApp.",
  },
};
