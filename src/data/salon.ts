export type ServiceCategory =
  | "Precision Hair"
  | "Colour & Gloss"
  | "Scalp & Keratin"
  | "Skin & Grooming";

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  name: string;
  durationMinutes: number;
  price: number;
  summary: string;
  included: string[];
  cadence: string;
  featured?: boolean;
}

export interface StudioSpace {
  id: string;
  tabLabel: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  details: string[];
}

export interface Specialist {
  id: string;
  initials: string;
  name: string;
  role: string;
  experience: string;
  specialties: string[];
  note: string;
}

export interface ClientNote {
  id: string;
  index: string;
  quote: string;
  author: string;
  service: string;
}

export const SERVICE_CATEGORIES: Array<"All" | ServiceCategory> = [
  "All",
  "Precision Hair",
  "Colour & Gloss",
  "Scalp & Keratin",
  "Skin & Grooming",
];

export const SERVICES: ServiceItem[] = [
  // Precision Hair (3 tiers)
  {
    id: "executive-grooming-cut",
    category: "Precision Hair",
    name: "Tailored Haircut & Finish",
    durationMinutes: 45,
    price: 350,
    summary:
      "Clean, structured shaping with seamless taper or layer detailing and matte or natural finish.",
    included: [
      "Contour & growth-pattern consultation",
      "Scissor-over-comb & precision detailing",
      "Refreshing wash & warm towel finish",
    ],
    cadence: "Every 3–4 weeks",
  },
  {
    id: "architectural-cut",
    category: "Precision Hair",
    name: "Signature Cut & Blow-Dry",
    durationMinutes: 60,
    price: 650,
    featured: true,
    summary:
      "Tailored wet-and-dry structural shaping designed around bone structure, natural fall, and daily styling habits.",
    included: [
      "10-minute diagnostic hair & lifestyle consultation",
      "Botanical cleanse & tension-release scalp massage",
      "Precision scissor cut with finished blow-dry",
    ],
    cadence: "Every 6–8 weeks",
  },
  {
    id: "silk-blowout",
    category: "Precision Hair",
    name: "Cut, Spa Wash & Silk Blow-Dry",
    durationMinutes: 75,
    price: 1100,
    summary:
      "Complete haircut paired with a deep-conditioning lipid mask and long-wearing, humidity-resistant silk polish.",
    included: [
      "Full structural cut & restyle",
      "Restorative protein & moisture mask",
      "Round-brush silk blow-dry & shine veil",
    ],
    cadence: "Every 6–8 weeks",
  },

  // Colour & Gloss (3 tiers)
  {
    id: "root-touch-up",
    category: "Colour & Gloss",
    name: "Ammonia-Free Root Touch-Up",
    durationMinutes: 60,
    price: 950,
    summary:
      "Seamless regrowth coverage matched precisely to your existing tone using gentle, ammonia-free pigments.",
    included: [
      "Custom undertone pigment matching",
      "Scalp-barrier protection & root application",
      "pH-balancing cleanse & blow-dry",
    ],
    cadence: "Every 4–5 weeks",
  },
  {
    id: "botanical-gloss",
    category: "Colour & Gloss",
    name: "Global Colour & Botanical Gloss",
    durationMinutes: 90,
    price: 2499,
    featured: true,
    summary:
      "Rich, reflective single-process colour from root to tip that seals the cuticle and restores mirror-like clarity.",
    included: [
      "Custom-blended L'Oréal INOA / Majirel formula",
      "Cuticle-sealing gloss & post-colour mask",
      "Signature blow-dry finish",
    ],
    cadence: "Every 6–8 weeks",
  },
  {
    id: "dimensional-balayage",
    category: "Colour & Gloss",
    name: "Bespoke Dimensional Balayage",
    durationMinutes: 150,
    price: 4499,
    summary:
      "Hand-painted tonal illumination crafted for soft grow-out, natural depth, and zero harsh regrowth lines.",
    included: [
      "Undertone & skin-harmony pigment mapping",
      "Bond-building additive mixed into lightener",
      "Custom demi-permanent gloss & restorative mask",
    ],
    cadence: "Every 12–16 weeks",
  },

  // Scalp & Keratin (3 tiers)
  {
    id: "micro-mist-scalp",
    category: "Scalp & Keratin",
    name: "Micro-Mist Scalp Therapy",
    durationMinutes: 60,
    price: 1299,
    summary:
      "Quiet, restorative wash-lounge ritual combining botanical oils, ultrasonic micro-mist, and acupressure.",
    included: [
      "Scalp hydration & buildup assessment",
      "Warm rosemary & cedarwood oil infusion",
      "20-minute acupressure wash & blow-dry",
    ],
    cadence: "Monthly",
  },
  {
    id: "keratin-cysteine",
    category: "Scalp & Keratin",
    name: "Cysteine & Keratin Smoothing",
    durationMinutes: 135,
    price: 4999,
    featured: true,
    summary:
      "Gentle protein infusion that softens frizz and cuts daily styling time while preserving natural volume.",
    included: [
      "Porosity & strand-strength assessment",
      "Protein smoothing infusion & thermal sealing",
      "Post-treatment sulfate-free care guide",
    ],
    cadence: "Every 3–4 months",
  },
  {
    id: "nanoplastia-ritual",
    category: "Scalp & Keratin",
    name: "Formaldehyde-Free Nanoplastia",
    durationMinutes: 165,
    price: 6499,
    summary:
      "Long-lasting amino-acid and organic-protein smoothing therapy that tames stubborn frizz and restores elasticity.",
    included: [
      "Full strand diagnostic & bond prep",
      "Organic amino-acid thermal sealing",
      "Take-home maintenance protocol",
    ],
    cadence: "Every 5–6 months",
  },

  // Skin & Grooming (3 tiers)
  {
    id: "dtan-express",
    category: "Skin & Grooming",
    name: "Radiance D-Tan & Cleanup",
    durationMinutes: 45,
    price: 699,
    summary:
      "Targeted de-tan and gentle pore cleanup to lift sun dullness, even skin tone, and refresh tired skin.",
    included: [
      "Enzyme cleanse & steam prep",
      "Botanical D-Tan pack & gentle extraction",
      "Soothing barrier serum & SPF finish",
    ],
    cadence: "Every 3–4 weeks",
  },
  {
    id: "barrier-facial",
    category: "Skin & Grooming",
    name: "Cellular Barrier Renewal Facial",
    durationMinutes: 60,
    price: 1499,
    featured: true,
    summary:
      "Results-driven facial focused on calming inflammation, restoring lipid balance, and sculpting facial tension.",
    included: [
      "Double enzyme cleanse & ultrasonic exfoliation",
      "Lymphatic drainage & facial sculpting massage",
      "Peptide hydro-jelly mask & soothing finish",
    ],
    cadence: "Every 4 weeks",
  },
  {
    id: "bridal-prep-ritual",
    category: "Skin & Grooming",
    name: "Pre-Occasion Glow & Grooming",
    durationMinutes: 90,
    price: 2799,
    summary:
      "Comprehensive skin, brow, and polish ritual designed ahead of weddings, portraits, or milestone events.",
    included: [
      "Illuminating facial & neck D-Tan",
      "Precision brow shaping & gentle face wax",
      "Hydrating lip & under-eye treatment",
    ],
    cadence: "2–3 days before event",
  },
];

export const STUDIO_SPACES: StudioSpace[] = [
  {
    id: "our-story",
    tabLabel: "01 · Our Studio",
    title: "Welcome to BAHA Unisex Salon",
    description:
      "Located in the heart of Nandini Layout, BAHA Unisex Salon brings together experienced hair stylists, colourists, and skin therapists in a warm, welcoming space.",
    image: "/images/salon/about-welcome.jpg",
    alt: "BAHA Unisex Salon reception desk with brand emblem and certification wall",
    details: [
      "Open 7 days · 09:00 AM – 08:00 PM",
      "Certified hair & skin specialists",
      "Saraswathipuram Main Rd, Bengaluru",
    ],
  },
  {
    id: "our-craft",
    tabLabel: "02 · Our Craft",
    title: "Designed for Calm Precision",
    description:
      "Every visit begins with a genuine conversation about your hair texture, skin goals, and routine—ensuring results that look effortless long after you leave.",
    image: "/images/salon/styling-floor.jpg",
    alt: "BAHA Unisex Salon styling stations with lit mirrors and cushioned chairs",
    details: [
      "One-on-one diagnostic consultations",
      "Sanitised instruments per guest",
      "Men, women & bridal styling",
    ],
  },
  {
    id: "our-products",
    tabLabel: "03 · Our Products",
    title: "Professional-Grade Formulations",
    description:
      "We stock only trusted, salon-tested colour systems and skin rituals—prioritising ammonia-free pigments, formaldehyde-free smoothing, and gentle botanical care.",
    image: "/images/salon/formulation-bar.jpg",
    alt: "BAHA Unisex Salon shelves stocked with L'Oréal professional colour and care products",
    details: [
      "L'Oréal INOA & Majirel colour",
      "Formaldehyde-free Nanoplastia",
      "Targeted facial & D-Tan rituals",
    ],
  },
];

export const SPECIALISTS: Specialist[] = [
  {
    id: "elena-vance",
    initials: "EV",
    name: "Elena Vance",
    role: "Creative Director · Precision Cutting",
    experience: "14 Years",
    specialties: ["Architectural Cuts", "Fine & Textured Hair", "Restyling"],
    note: "Trained in London and Milan, Elena focuses on low-maintenance silhouettes that hold their geometry weeks after leaving the chair.",
  },
  {
    id: "marcus-chen",
    initials: "MC",
    name: "Marcus Chen",
    role: "Lead Colourist & Formulation Specialist",
    experience: "11 Years",
    specialties: ["Dimensional Balayage", "Corrective Colour", "Botanical Gloss"],
    note: "Known for seamless, sun-quiet dimension and strict hair-integrity protocols using bond-building, ammonia-free chemistry.",
  },
  {
    id: "amara-patel",
    initials: "AP",
    name: "Amara Patel",
    role: "Senior Scalp & Skin Therapist",
    experience: "9 Years",
    specialties: ["Micro-Mist Scalp", "Nanoplastia", "Barrier Facials"],
    note: "Combines trichology-informed scalp diagnostics with restorative lymphatic bodywork for long-term hair and skin resilience.",
  },
];

export const CLIENT_NOTES: ClientNote[] = [
  {
    id: "note-1",
    index: "01",
    quote:
      "The first salon I have visited where the consultation actually shapes the cut. Six weeks later, my hair still falls into place without fighting it.",
    author: "Claire M.",
    service: "Architectural Cut & Blow-Dry",
  },
  {
    id: "note-2",
    index: "02",
    quote:
      "Calm, punctual, and deeply professional. No loud music, no rushed upselling—just thoughtful colour work that looks completely natural in daylight.",
    author: "Rohan S.",
    service: "Bespoke Dimensional Balayage",
  },
  {
    id: "note-3",
    index: "03",
    quote:
      "The quiet wash lounge alone makes this studio worth the appointment. My scalp health and hair texture transformed after two micro-mist sessions.",
    author: "Nadia K.",
    service: "Japanese Micro-Mist Scalp Therapy",
  },
];

export const STUDIO_HOURS = [
  { day: "Monday – Friday", hours: "09:00 AM – 08:00 PM" },
  { day: "Saturday", hours: "09:00 AM – 08:00 PM" },
  { day: "Sunday", hours: "09:00 AM – 08:00 PM" },
];

export const SALON_INFO = {
  name: "BAHA Unisex Salon",
  tagline: "Hair · Skin · Beauty",
  addressLine1: "2nd Floor, Hotel Prashanth Building, No. 8",
  addressLine2: "Saraswathipuram Main Rd, JS Nagar, Nandini Layout",
  city: "Bengaluru, Karnataka 560096",
  hoursShort: "Mon – Sun · 09:00 AM – 08:00 PM",
  mapsUrl: "https://share.google/eHtM0rmOvcTKUXSxp",
};
