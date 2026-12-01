import type { SiteOverrides } from "./site";

export const siteOverrides: SiteOverrides = {
  phone: "07XX XXX XXX",
  phoneE164: "40700000000",
  email: "contact@subcort.ro",
  address: "Str. ... nr. ...",
  postalCode: "210000",

  legal: {
    form: "SRL",
    legalName: "Subcort S.R.L.",
    cui: "RO00000000",
    regNumber: "J18/000/2024",
    shareCapital: "200 RON",
    dpoEmail: "contact@subcort.ro",
  },

  social: {
    facebook: "https://facebook.com/...",
    instagram: "https://instagram.com/...",
  },

  demo: {
    show: true,
    text: "Site demonstrativ. Datele de contact și firma sunt fictive (concept de prezentare).",
  },
};
