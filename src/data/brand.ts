/**
 * Single source of truth for a Nifty Studio client site.
 *
 * Swap this file, replace public/logo.svg, and the rest of the starter
 * restyles and rewrites itself. Components read from here. JSON-LD reads
 * from here. The quote estimator reads from here.
 *
 * The default brand is Ridgeview Remodeling, a fictional East County
 * showcase. Replace every field before a real client launch. Sample
 * testimonials stay labeled as samples until real reviews exist.
 */

export type Palette = {
  background: string;
  surface: string;
  ink: string;
  accent: string;
  mute: string;
};

export type Typography = {
  display: string;
  body: string;
  googleFontsHref: string;
};

export type NavItem = {
  label: string;
  href: string;
};

export type ServiceItem = {
  id: string;
  name: string;
  summary: string;
  detail: string;
  bullets: string[];
  estimateMin: number;
  estimateMax: number;
};

export type PackageItem = {
  id: string;
  name: string;
  priceLabel: string;
  timeline: string;
  summary: string;
  includes: string[];
  featured?: boolean;
};

export type ComparisonItem = {
  id: string;
  title: string;
  caption: string;
  beforeLabel: string;
  afterLabel: string;
  beforeTitle: string;
  beforeBody: string;
  afterTitle: string;
  afterBody: string;
};

export type Testimonial = {
  name: string;
  city: string;
  project: string;
  quote: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type EstimatorOption = {
  id: string;
  label: string;
  multiplier: number;
};

export type Brand = {
  business: {
    name: string;
    shortName: string;
    legalName: string;
    tagline: string;
    description: string;
    phone: string;
    phoneHref: string;
    email: string;
    city: string;
    region: string;
    regionCode: string;
    postalCode: string;
    country: string;
    streetAddress: string;
    serviceAreas: string[];
    hours: string;
    priceRange: string;
    schemaType: "LocalBusiness" | "HomeAndConstructionBusiness" | "GeneralContractor";
    foundingNote: string;
  };
  seo: {
    title: string;
    description: string;
    locale: string;
  };
  forms: {
    web3formsAccessKey: string;
    endpoint: string;
    successPath: string;
  };
  palette: Palette;
  typography: Typography;
  nav: NavItem[];
  hero: {
    eyebrow: string;
    headline: string;
    sub: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    trust: string[];
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    body: string[];
    facts: { label: string; value: string }[];
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    items: ServiceItem[];
  };
  packages: {
    eyebrow: string;
    title: string;
    intro: string;
    items: PackageItem[];
  };
  comparisons: {
    eyebrow: string;
    title: string;
    intro: string;
    items: ComparisonItem[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    disclaimer: string;
    items: Testimonial[];
  };
  faq: {
    eyebrow: string;
    title: string;
    intro: string;
    items: FaqItem[];
  };
  estimator: {
    eyebrow: string;
    title: string;
    intro: string;
    sizes: EstimatorOption[];
    finishes: EstimatorOption[];
    timelines: { id: string; label: string }[];
    footnote: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    submitLabel: string;
    privacy: string;
  };
  demo: {
    enabled: boolean;
    banner: string;
    jsonLdNote: string;
  };
  footer: {
    blurb: string;
  };
};

export const brand: Brand = {
  business: {
    name: "Ridgeview Remodeling",
    shortName: "Ridgeview",
    legalName: "Ridgeview Remodeling LLC",
    tagline: "Kitchens, baths, and ADUs finished on a written schedule.",
    description:
      "Kitchen, bathroom, ADU, and whole-home remodels in El Cajon, La Mesa, Santee, Alpine, and Rancho San Diego. Written scope, fixed price, and weekly updates.",
    phone: "(619) 555-0180",
    phoneHref: "tel:+16195550180",
    email: "hello@ridgeviewremodeling.example",
    city: "El Cajon",
    region: "California",
    regionCode: "CA",
    postalCode: "92020",
    country: "US",
    streetAddress: "Serving East County San Diego",
    serviceAreas: ["El Cajon", "La Mesa", "Santee", "Alpine", "Rancho San Diego"],
    hours: "Monday to Friday, 7:30am to 5:00pm",
    priceRange: "$$$",
    schemaType: "HomeAndConstructionBusiness",
    foundingNote: "East County crew. One lead on every job.",
  },
  seo: {
    title: "Kitchen and Bath Remodel in El Cajon | Ridgeview Remodeling",
    description:
      "Kitchen, bathroom, ADU, and whole-home remodels in El Cajon and East County San Diego. Fixed-price quotes, a written schedule, and a crew that finishes.",
    locale: "en_US",
  },
  forms: {
    web3formsAccessKey: "YOUR_WEB3FORMS_ACCESS_KEY",
    endpoint: "https://api.web3forms.com/submit",
    successPath: "/thanks/",
  },
  palette: {
    background: "#FAF7F2",
    surface: "#F3EDE3",
    ink: "#0F1C2E",
    accent: "#C2410C",
    mute: "#5C564C",
  },
  typography: {
    display: "Fraunces",
    body: "Manrope",
    googleFontsHref:
      "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Manrope:wght@400;500;600;700&display=swap",
  },
  nav: [
    { label: "Services", href: "/services/" },
    { label: "Work", href: "/#work" },
    { label: "About", href: "/about/" },
    { label: "Estimate", href: "/#estimate" },
    { label: "FAQ", href: "/#faq" },
  ],
  hero: {
    eyebrow: "East County San Diego",
    headline: "Remodels that finish on schedule",
    sub: "Ridgeview Remodeling builds kitchens, bathrooms, ADUs, and whole-home projects across East County. You get a written scope, a fixed price, and a start date the crew keeps.",
    primaryCta: { label: "Get a written quote", href: "/#estimate" },
    secondaryCta: { label: "See the work", href: "/#work" },
    trust: ["Written scope", "Fixed price", "Weekly updates", "East County crew"],
  },
  about: {
    eyebrow: "The crew",
    title: "One lead, one schedule, one phone that gets answered.",
    lead: "Ridgeview is a fictional East County remodeler used as the default brand in this starter kit. The structure is what a real local business site needs on day one.",
    body: [
      "Most local sites hide the price, bury the phone number, and leave the homeowner guessing. This starter puts the offer, the service area, the process, and a working quote path on the first visit.",
      "A real client launch swaps the name, the mark, the extracted palette, the cities, and the proof. The routes, schema, motion, and form stay in place.",
      "Until real reviews exist, testimonials stay labeled as samples. Fabricated review markup is left out of JSON-LD on purpose.",
    ],
    facts: [
      { label: "Based in", value: "El Cajon, California" },
      { label: "Service area", value: "East County San Diego" },
      { label: "Hours", value: "Monday to Friday, 7:30am to 5:00pm" },
      { label: "Reply time", value: "Within one business day" },
    ],
  },
  services: {
    eyebrow: "What we build",
    title: "Four jobs, done properly.",
    intro:
      "The crew that starts the project is the crew that finishes it. Each service has a clear range so a homeowner can tell early whether a conversation is worth having.",
    items: [
      {
        id: "kitchen",
        name: "Kitchen remodels",
        summary: "Cabinets, counters, lighting, and the systems behind the walls.",
        detail:
          "We take kitchens down and put them back on one schedule. Cabinet layout, counters, plumbing, electrical, and finish work stay with one crew.",
        bullets: [
          "Cabinet and countertop installation",
          "Wall removal and new lighting",
          "Plumbing, gas, and electrical updates",
        ],
        estimateMin: 45000,
        estimateMax: 110000,
      },
      {
        id: "bathroom",
        name: "Bathroom remodels",
        summary: "Waterproofing, tile, glass, and a room that is ready in weeks.",
        detail:
          "Full bathroom rebuilds, from the pan and waterproofing through tile, vanity, and glass. Most baths finish in three to five weeks.",
        bullets: [
          "Shower pans and waterproofing",
          "Tile, vanities, and glass",
          "Layout changes and new venting",
        ],
        estimateMin: 25000,
        estimateMax: 60000,
      },
      {
        id: "adu",
        name: "ADUs and garage conversions",
        summary: "Plans, city submittals, and a finished unit with its own entry.",
        detail:
          "Detached ADUs and garage conversions. We handle drawings, submittals, and the build so the owner is not chasing permits alone.",
        bullets: [
          "Plans and city submittals",
          "Detached builds and garage conversions",
          "Utility runs, kitchenette, and full bath",
        ],
        estimateMin: 150000,
        estimateMax: 320000,
      },
      {
        id: "wholehome",
        name: "Whole-home remodels",
        summary: "Phased work that keeps the house livable where it can.",
        detail:
          "Larger projects with a real plan. We phase the work, name the weeks the house will be hard to live in, and keep one schedule posted.",
        bullets: [
          "Floor plan and structural changes",
          "Rewiring, repiping, and HVAC",
          "Floors, kitchen, and baths in one pass",
        ],
        estimateMin: 120000,
        estimateMax: 280000,
      },
    ],
  },
  packages: {
    eyebrow: "How jobs are scoped",
    title: "Three ways a project usually starts.",
    intro:
      "These are planning bands, not a contract. The written quote is the number that counts. A real client replaces these ranges with their own.",
    items: [
      {
        id: "refresh",
        name: "Room refresh",
        priceLabel: "$25,000 to $60,000",
        timeline: "Three to five weeks",
        summary: "A single bath or a focused kitchen update with a tight written scope.",
        includes: [
          "On-site measure and written range",
          "Fixed-price quote before demo",
          "Weekly written update",
        ],
      },
      {
        id: "signature",
        name: "Signature remodel",
        priceLabel: "$45,000 to $110,000",
        timeline: "Six to ten weeks",
        summary: "A full kitchen or a primary bath rebuilt around how the house is used.",
        includes: [
          "Layout, lighting, and finish plan",
          "Permit handling",
          "One lead from demo to punch list",
        ],
        featured: true,
      },
      {
        id: "addition",
        name: "ADU or whole home",
        priceLabel: "From $150,000",
        timeline: "Five to eight months",
        summary: "A conversion, a detached unit, or a phased whole-home remodel.",
        includes: [
          "Plans and city submittals",
          "Milestone payment schedule",
          "A finish date named in the quote",
        ],
      },
    ],
  },
  comparisons: {
    eyebrow: "Before and after",
    title: "Drag the handle. See the room change.",
    intro:
      "Each pair is a drawn demonstration for this starter kit, not a photograph of a real job. A client launch swaps these for real project photos.",
    items: [
      {
        id: "kitchen-compare",
        title: "Closed galley to open kitchen",
        caption: "A wall comes out, the island lands, and the room finally holds a table.",
        beforeLabel: "Before",
        afterLabel: "After",
        beforeTitle: "Closed galley",
        beforeBody: "Low light, a boxed-in range wall, and no place to sit.",
        afterTitle: "Open kitchen",
        afterBody: "Island, daylight, and a clear path from the sink to the table.",
      },
      {
        id: "bath-compare",
        title: "Hall bath rebuild",
        caption: "The old tub surround comes out. Waterproofing, glass, and a quieter room go in.",
        beforeLabel: "Before",
        afterLabel: "After",
        beforeTitle: "Worn hall bath",
        beforeBody: "Stained grout, a leaking pan, and a vanity that no longer closes.",
        afterTitle: "Rebuilt bath",
        afterBody: "Curbless shower, new venting, and tile that can actually be cleaned.",
      },
    ],
  },
  testimonials: {
    eyebrow: "Homeowners",
    title: "What a finished job should feel like.",
    disclaimer:
      "Sample quotes. Ridgeview Remodeling is a fictional brand in this starter kit. These lines are written examples, not real customer reviews.",
    items: [
      {
        name: "Sample homeowner",
        city: "La Mesa",
        project: "Bathroom remodel",
        quote:
          "They gave us a fixed price and a finish date, and they hit both. When they found old pipe behind the shower, they showed me, priced it, and waited.",
      },
      {
        name: "Sample homeowner",
        city: "Santee",
        project: "Kitchen remodel",
        quote:
          "The kitchen took eight weeks, which is what the quote said. I got a written update every Friday, so I never had to chase anyone.",
      },
      {
        name: "Sample homeowner",
        city: "El Cajon",
        project: "Detached ADU",
        quote:
          "Permitting took longer than anyone wanted. They told us that upfront and kept us posted. The build itself ran on the schedule they wrote down.",
      },
    ],
  },
  faq: {
    eyebrow: "Questions",
    title: "The things people ask before they call.",
    intro: "Straight answers, with the written quote named as the source of the real number.",
    items: [
      {
        question: "What does a remodel actually cost?",
        answer:
          "Bathrooms usually run $25,000 to $60,000. Kitchens run $45,000 to $110,000. ADUs start around $150,000. The written quote gives the real number, line by line, before you sign anything.",
      },
      {
        question: "How long will it take?",
        answer:
          "Bathrooms run three to five weeks. Kitchens run six to ten weeks. ADUs run five to eight months including permitting. The quote names a start date and a finish date.",
      },
      {
        question: "Do I need permits, and who pulls them?",
        answer:
          "Most of this work needs a permit, and we pull it. We prepare the drawings, submit to the city or county, and meet the inspectors. Permit time is built into the schedule.",
      },
      {
        question: "Can we live in the house while you work?",
        answer:
          "Usually yes. For a single bath or kitchen we seal the work area and keep one path clean. For whole-home work we say plainly if you should move out for a stretch.",
      },
      {
        question: "How does the payment schedule work?",
        answer:
          "Payments follow the work. A deposit to start, then progress payments tied to completed milestones. You never pay for work that has not happened.",
      },
      {
        question: "What if the job changes after walls are open?",
        answer:
          "Changes go through a written change order you approve before we touch them. Hidden conditions are priced the same way. Nothing is added without a signature.",
      },
    ],
  },
  estimator: {
    eyebrow: "Quote estimator",
    title: "See a range, then send the brief.",
    intro:
      "Pick the job, the size, and the finish. The estimator writes a structured brief into the form so the first email already has the details that matter.",
    sizes: [
      { id: "compact", label: "Compact", multiplier: 0.85 },
      { id: "typical", label: "Typical", multiplier: 1 },
      { id: "large", label: "Large", multiplier: 1.25 },
    ],
    finishes: [
      { id: "practical", label: "Practical", multiplier: 0.9 },
      { id: "signature", label: "Signature", multiplier: 1 },
      { id: "custom", label: "Custom", multiplier: 1.2 },
    ],
    timelines: [
      { id: "asap", label: "As soon as possible" },
      { id: "quarter", label: "1 to 3 months" },
      { id: "half", label: "3 to 6 months" },
      { id: "planning", label: "Still planning" },
    ],
    footnote:
      "Ranges, not quotes. The written quote is the number that counts, after a walkthrough.",
  },
  contact: {
    eyebrow: "Start a project",
    title: "Send the brief. Get a written reply.",
    intro:
      "The estimator can fill this in. A person reads every request. There is no obligation and no call list.",
    submitLabel: "Send the project brief",
    privacy:
      "We use this to prepare your estimate and nothing else. Details are never sold or shared with lead brokers.",
  },
  demo: {
    enabled: true,
    banner:
      "Studio showcase. Ridgeview Remodeling is a fictional brand used to demonstrate this starter kit.",
    jsonLdNote:
      "Fictional business. This is a starter-kit demonstration, not a real contractor. Ridgeview Remodeling does not exist, holds no license, and has never built anything.",
  },
  footer: {
    blurb:
      "Ridgeview Remodeling. Kitchens, bathrooms, ADUs, and whole-home remodels in East County San Diego.",
  },
};

export default brand;
