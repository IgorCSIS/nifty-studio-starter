/** The shape of a brand file. The editor and `npm run check` hold you to it. */

export type ObjectKind = "tape" | "print" | "drawer" | "tile" | "door" | "switch";

export type Link = { label: string; href: string };

/**
 * Four ways to show a service. Paths are inside public/, except photo names,
 * which are file names inside art/photos/.
 *
 * scene  A rendered room that stands on the page, with a divider to drag.
 *        `folder` holds {wide,tall}-{before,after}.webp and wide-*-1280.webp.
 * photo  Real job photos. Give both for a divider, or only `after`.
 * band   One dark, full-width picture with the words over its left side.
 */
export type ServicePicture =
  | { style: "scene"; folder: string; beforeAlt: string; afterAlt: string }
  | { style: "photo"; before?: string; after: string; beforeAlt?: string; afterAlt: string }
  | { style: "band"; wide: string; tall: string };

export type Range = { min: number; max: number; timeline: string };

export type Service = {
  /** Short, lowercase, no spaces. Used in links and by the estimator. */
  id: string;
  name: string;
  body: string;
  prices: { range: string; note?: string }[];
  /** What the picture shows. */
  shown: string;
  includes: string[];
  button: { kind: ObjectKind; label: string };
  picture: ServicePicture;
  estimate: {
    /** On the estimator key. Keep it to one or two words. */
    key: string;
    /** In the quote form and the email subject. */
    project: string;
    /** Picture above the price: a path in public/ or a name in art/photos/. */
    picture: string;
    /** One range per finish, in the same order as estimator.finishes. */
    sizes: { label: string; ranges: Range[] }[];
  };
};

export type HeroStop = {
  name: string;
  wide: string;
  tall: string;
  /** The color at the top of the picture, so the page meets it. */
  sky: string;
  /** True when the picture is dark enough to need light text. */
  night?: boolean;
};

export type Question = { label: string; help?: string; options: string[] };

export type Brand = {
  business: {
    name: string;
    /** The name as it sits beside the badge: one large line, one small. */
    lockup: [string, string];
    shortName: string;
    description: string;
    phone: string;
    email: string;
    hours: string;
    /** The same hours for search engines, such as "Mo-Fr 07:30-16:00". */
    hoursCode: string;
    region: string;
    address: { street?: string; city: string; state: string; stateName: string; zip?: string };
    cities: string[];
    serviceAreaNote: string;
    schemaType: "GeneralContractor" | "HomeAndConstructionBusiness" | "Electrician" | "Plumber" | "HousePainter" | "RoofingContractor" | "HVACBusiness" | "LocalBusiness";
    /** The license line for the footer, or null. */
    license: string | null;
  };

  /** Set to null for a real client. It removes every demo notice at once. */
  demo: null | { short: string; body: string; footer: string; search: string; link: Link };

  colors: { primary: string; accent: string };

  fonts: {
    display: string;
    body: string;
    /** Extra settings for the headings, or "normal". */
    displaySettings: string;
    stylesheet: string;
  };

  seo: { title: string; description: string };
  form: { accessKey: string };

  nav: Link[];
  cta: { label: string; button: ObjectKind };

  hero: {
    place: string;
    headline: string;
    sub: string;
    secondary: Link & { button: ObjectKind };
    alt: string;
    /** One picture, or several of the same view for the time-of-day dial. */
    stops: HeroStop[];
    /** Which stop shows first, counting from 0. */
    resting: number;
    dialLabel: string;
    /** True for an ordinary photo, so it fades out behind the words. */
    fade?: boolean;
  };

  trust: string[];

  services: { title: string; intro: string; items: Service[] };

  reviews: null | {
    title: string;
    /** True keeps the "Sample review" label on every card. */
    sample: boolean;
    note: string;
    items: { name: string; city: string; project: string; body: string }[];
  };

  process: {
    title: string;
    intro: string;
    steps: { icon: "visit" | "quote" | "build"; name: string; body: string; deliverable: string }[];
  };

  estimator: {
    title: string;
    intro: string;
    finishes: { label: string; note: string }[];
    /** Which finish is chosen on arrival, counting from 0. */
    startFinish: number;
    moversTitle: string;
    movers: string[];
    footnote: string;
  };

  quote: {
    title: string;
    intro: string;
    unsure: string;
    timeline: Question;
    /** `upTo` lets the estimator choose the matching budget. */
    budget: { label: string; help: string; options: { label: string; upTo?: number }[]; unsure: string };
    cityExample: string;
    detailsHint: string;
    sourceHint: string;
    submit: string;
    privacy: string;
    nextTitle: string;
    next: string[];
    nextNote: string;
  };

  faq: { title: string; note: string; items: { q: string; a: string }[] };

  packages: null | {
    title: string;
    intro: string;
    items: { name: string; price: string; timeline: string; body: string; includes: string[] }[];
  };

  about: null | {
    title: string;
    lead: string;
    body: string[];
    facts: { label: string; value: string }[];
  };

  thanks: {
    title: string;
    body: string;
    saveTitle: string;
    saveBody: string;
    urgentTitle: string;
    urgentBody: string;
    prepTitle: string;
    prep: string[];
    checklistTitle: string;
    checklistIntro: string;
    checklist: string[];
  };

  footer: { blurb: string; credit: Link | null };
};
