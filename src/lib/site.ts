/* ===========================================================================
   FIT SPACE — Configuration & contenu du site
   ---------------------------------------------------------------------------
   👉 TOUT ce qui est marqué « TODO » doit être complété avant la mise en ligne.
      Centralisé ici pour qu'on n'ait qu'un seul fichier à éditer.
   ===========================================================================*/

export const site = {
  name: "Fit Space",
  legalName: "Fit Space — Personal Training",
  tagline: "Personal training & coaching fonctionnel",

  // TODO: remplacer par le vrai domaine Vercel / final avant déploiement
  url: "https://fitspace-temara.vercel.app",

  city: "Témara",
  // TODO: adresse postale exacte (numéro, rue) — Guich El Oudaya, Témara
  address: {
    street: "Guich El Oudaya",
    locality: "Témara",
    region: "Rabat-Salé-Kénitra",
    country: "Maroc",
    countryCode: "MA",
  },
  geo: { lat: 33.9411783, lng: -6.8858156 },
  mapsPlaceUrl:
    "https://www.google.com/maps/place/FIT+SPACE/@33.9411783,-6.8858156,17z",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=33.9411783,-6.8858156&z=16&hl=fr&output=embed",

  // Numéro WhatsApp au format international, SANS « + » ni espaces.
  whatsapp: "212661206005",
  // Téléphone affiché (format lisible) — 0661206005
  phoneDisplay: "+212 661 20 60 05",

  social: {
    // TODO: liens réseaux sociaux réels (laisser vide pour masquer)
    instagram: "https://instagram.com/",
    facebook: "",
    tiktok: "",
  },

  coach: {
    // TODO: nom réel du coach / fondateur (visible sur les photos)
    name: "Coach Fit Space",
    role: "Coach & fondateur",
    // TODO: certifications réelles (le cas échéant)
    certifications: "Entraînement fonctionnel",
  },

  // TODO: horaires réels. (open: "" => affiché « Fermé »)
  hours: [
    { day: "Lundi", open: "07:00", close: "22:00" },
    { day: "Mardi", open: "07:00", close: "22:00" },
    { day: "Mercredi", open: "07:00", close: "22:00" },
    { day: "Jeudi", open: "07:00", close: "22:00" },
    { day: "Vendredi", open: "07:00", close: "22:00" },
    { day: "Samedi", open: "09:00", close: "20:00" },
    { day: "Dimanche", open: "", close: "" },
  ] as ReadonlyArray<{ day: string; open: string; close: string }>,
} as const;

/** Lien WhatsApp avec message pré-rempli (deep link wa.me). */
export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  "Bonjour Fit Space, je souhaite réserver une séance d'essai.";

/** Correspondance jour → code schema.org pour les horaires structurés. */
export const SCHEMA_DAYS: Record<string, string> = {
  Lundi: "Monday",
  Mardi: "Tuesday",
  Mercredi: "Wednesday",
  Jeudi: "Thursday",
  Vendredi: "Friday",
  Samedi: "Saturday",
  Dimanche: "Sunday",
};
