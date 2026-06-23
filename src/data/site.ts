/**
 * Single source of truth for brand, contacts, legal.
 * Resolves several inconsistencies in the legacy Joomla site:
 *  - display email == mailto email (legacy mismatched info@ vs andrea@)
 *  - one canonical address (legacy alternated Viale Dante / Viale Porto Torres)
 *  - https everywhere
 *
 * NB — DA CONFERMARE COL CLIENTE (brief §10):
 *   address.street  → Viale Dante, 36b   (Houzz/legacy diceva Viale Porto Torres, 4A)
 *   email           → info@architettosaba.it
 */
export const site = {
  name: "Andrea Saba",
  brandSuffix: "Architetto",
  brand: {
    italic: "Andrea", // Playfair Display Italic
    bold: "SABA", // Inter Black
  },
  description:
    "Studio di architettura residenziale a Sassari. Progettazione, ristrutturazione e costruzione chiavi in mano di immobili residenziali in tutto il Nord Sardegna.",

  legalName: "Andrea Saba",
  vat: "02543070904",

  email: "info@architettosaba.it", // DA CONFERMARE
  phone: "+39 349 390 1873",
  phoneRaw: "+393493901873",
  whatsapp: "https://wa.me/3493901873",

  address: {
    street: "Viale Dante, 36b", // DA CONFERMARE
    city: "Sassari",
    province: "SS",
    postalCode: "07100",
    country: "IT",
    region: "Sardegna",
  },

  social: {
    facebook: "https://www.facebook.com/andreasabaarchitetto",
    linkedin: "https://www.linkedin.com/in/andrea-saba-architetto/",
    instagram: "https://www.instagram.com/andreasabaarchitetto/",
  },

  status: {
    available: true,
    label: "DISPONIBILE PER NUOVI PROGETTI · 2026",
  },

  // Hero glass-card readout — DA CONFERMARE (hard-coded per ora)
  stats: {
    activeProjects: 4,
    citiesCovered: 8,
    delivered2025: 3,
    ref: "SARDA-2026-Q2",
  },

  areas: [
    "Sassari",
    "Alghero",
    "Castelsardo",
    "Sorso",
    "Porto Torres",
    "Stintino",
    "Olbia",
    "Tempio Pausania",
  ],

  founder: {
    name: "Andrea Saba",
    title: "Architetto",
    sinceYear: 2012,
  },

  legal: {
    privacyUrl:
      "https://app.legalblink.it/api/documents/65fb06d5efb232001aa9b26d/privacy-policy-per-siti-web-o-e-commerce-it",
    // Cookie policy legacy era malformato; placeholder finché non fornito.
    cookieUrl: "/cookie-policy",
  },
} as const;

export type Site = typeof site;
