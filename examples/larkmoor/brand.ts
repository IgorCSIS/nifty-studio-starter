/**
 * A second finished brand, to show how far one file goes: other colors, other
 * fonts, two services instead of four, one hero picture, job photos in place
 * of a rendered room, no reviews and no packages.
 *
 * `npm run example` builds it into dist-example/ and leaves your own brand
 * alone. Larkmoor is fictional, and so are its prices.
 */
import type { Brand } from "../../src/data/types";

export const brand: Brand = {
  business: {
    name: "Larkmoor Kitchen & Bath",
    lockup: ["Larkmoor", "Kitchen & Bath"],
    shortName: "Larkmoor",
    description: "Kitchen and bathroom remodels in Temecula, Murrieta, Menifee and Fallbrook, drawn before they are priced.",
    phone: "(951) 555-0137",
    email: "studio@larkmoor.example",
    hours: "Monday to Saturday, 8:00 to 5:00",
    hoursCode: "Mo-Sa 08:00-17:00",
    region: "Temecula Valley",
    address: { city: "Temecula", state: "CA", stateName: "California" },
    cities: ["Temecula", "Murrieta", "Menifee", "Fallbrook"],
    serviceAreaNote: "We stay within forty minutes of the shop, so the same people can be at your house every morning.",
    schemaType: "HomeAndConstructionBusiness",
    license: null,
  },

  demo: {
    short: "Demo site",
    body: "Larkmoor is a fictional company, used to show the Nifty Studio starter kit.",
    footer: "Larkmoor Kitchen & Bath is a fictional brand. This site is a sample built by Igor Lima of Nifty Studio.",
    search: "Fictional business. This is a demonstration site built by Igor Lima of Nifty Studio, not a real contractor. Larkmoor Kitchen & Bath does not exist, holds no license, and has never built anything.",
    link: { label: "See who built it", href: "https://niftystudio.pages.dev/" },
  },

  colors: { primary: "#123A2C", accent: "#8A2846" },

  fonts: {
    display: "Bricolage Grotesque",
    body: "Figtree",
    displaySettings: "normal",
    stylesheet: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..700&family=Figtree:wght@400;500;600&display=swap",
  },

  seo: {
    title: "Kitchen & Bath Remodeling in Temecula | Larkmoor",
    description: "Kitchens and bathrooms in Temecula, Murrieta, Menifee and Fallbrook. See the drawings and the full price before any work starts.",
  },

  form: { accessKey: "YOUR_WEB3FORMS_ACCESS_KEY" },

  nav: [
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Estimate", href: "#estimate" },
    { label: "FAQ", href: "#faq" },
    { label: "About", href: "/about/" },
  ],

  cta: { label: "Plan my kitchen", button: "tape" },

  hero: {
    place: "Temecula Valley",
    headline: "Kitchens drawn first, then priced to the drawer",
    sub: "You see the room, the materials and the full price before anyone lifts a hammer. Then one crew builds what you approved.",
    secondary: { label: "See the rooms", href: "#projects", button: "print" },
    alt: "A model kitchen with dark green cabinets, a stone island with three stools, open shelves and an oak floor.",
    resting: 0,
    dialLabel: "Time of day",
    stops: [
      {
        name: "Kitchen",
        wide: "made/rooms/kitchen-wide-after.webp",
        tall: "made/rooms/kitchen-tall-after.webp",
        sky: "#e2d0be",
      },
    ],
  },

  trust: ["Drawings before demolition", "One crew, start to finish", "Fixed-price quotes", "Kitchens and baths only"],

  services: {
    title: "Two rooms, and nothing else",
    intro: "Kitchens and bathrooms are all we do. Drag each picture to see the room before and after. These are demonstration models, not client photos.",
    items: [
      {
        id: "kitchen",
        name: "Kitchens",
        body: "Cabinets, counters, lighting and the pipes and wires behind them, drawn as one plan and built by one crew.",
        prices: [{ range: "$48,000 to $115,000" }],
        shown: "A closed kitchen opened to the dining side, with an island where the wall stood.",
        includes: [
          "Cabinet layout, counters and finish work",
          "Wall removal and new lighting",
          "Plumbing, gas and electrical updates",
        ],
        button: { kind: "drawer", label: "Price a kitchen" },
        picture: {
          style: "scene",
          folder: "made/rooms/kitchen",
          beforeAlt: "Before: a closed-in kitchen with oak cabinets, a checkered floor, and a wall between the kitchen and the table.",
          afterAlt: "After: the wall is gone, with dark green cabinets, a stone island with three stools, open shelves, and an oak floor.",
        },
        estimate: {
          key: "Kitchen",
          project: "Kitchen remodel",
          picture: "made/rooms/kitchen-after-800.webp",
          sizes: [
            {
              label: "Compact, under 120 sq ft",
              ranges: [
                { min: 48_000, max: 62_000, timeline: "6 to 8 weeks" },
                { min: 60_000, max: 82_000, timeline: "7 to 9 weeks" },
              ],
            },
            {
              label: "Standard, 120 to 200 sq ft",
              ranges: [
                { min: 58_000, max: 78_000, timeline: "7 to 9 weeks" },
                { min: 76_000, max: 98_000, timeline: "8 to 10 weeks" },
              ],
            },
            {
              label: "Large, over 200 sq ft",
              ranges: [
                { min: 72_000, max: 92_000, timeline: "8 to 10 weeks" },
                { min: 90_000, max: 115_000, timeline: "9 to 12 weeks" },
              ],
            },
          ],
        },
      },
      {
        id: "bathroom",
        name: "Bathrooms",
        body: "New waterproofing, tile, glass and storage, planned so the room works before it looks good.",
        prices: [{ range: "$26,000 to $62,000" }],
        shown: "A tub and curtain traded for a walk-in shower and a double vanity.",
        includes: ["Shower pan and waterproofing", "Tile, vanity and glass", "Layout changes and new venting"],
        button: { kind: "tile", label: "Price a bathroom" },
        picture: {
          style: "photo",
          before: "bath-before.jpg",
          after: "bath-after.jpg",
          beforeAlt: "Before: a bathroom with pink tile, a tub behind a curtain, and a small oak vanity.",
          afterAlt: "After: a walk-in tiled shower behind clear glass, and a floating double vanity with round mirrors.",
        },
        estimate: {
          key: "Bathroom",
          project: "Bathroom remodel",
          picture: "bath-after.jpg",
          sizes: [
            {
              label: "Hall bath",
              ranges: [
                { min: 26_000, max: 38_000, timeline: "3 to 4 weeks" },
                { min: 34_000, max: 48_000, timeline: "4 to 5 weeks" },
              ],
            },
            {
              label: "Primary bath",
              ranges: [
                { min: 36_000, max: 50_000, timeline: "4 to 5 weeks" },
                { min: 46_000, max: 62_000, timeline: "5 to 6 weeks" },
              ],
            },
          ],
        },
      },
    ],
  },

  reviews: null,

  process: {
    title: "You approve the room before we touch it",
    intro: "Most remodel arguments start with something nobody drew. So we draw it.",
    steps: [
      {
        icon: "visit",
        name: "Measure",
        body: "We measure the room, open what we can, and ask how you use it on a normal weekday.",
        deliverable: "A measured plan of the room as it is.",
      },
      {
        icon: "quote",
        name: "Draw and price",
        body: "You get the new room in drawings, with every cabinet, tile and fixture named and priced.",
        deliverable: "Drawings and a fixed price, within two weeks.",
      },
      {
        icon: "build",
        name: "Build",
        body: "One crew builds the drawing. If something behind the wall changes it, you approve the change first.",
        deliverable: "A finish date, and a short update every Friday.",
      },
    ],
  },

  estimator: {
    title: "Try a price before you call",
    intro: "Pick the room, the finish and a rough size. You get an honest planning range.",
    finishes: [
      { label: "Classic", note: "Solid wood fronts, quartz counters, clean tile." },
      { label: "Bespoke", note: "Made-to-order cabinets, natural stone and handmade tile." },
    ],
    startFinish: 0,
    moversTitle: "What moves the number",
    movers: [
      "Moving the sink, the range or a drain",
      "Taking out a wall that holds up the floor above",
      "Made-to-order cabinets instead of standard sizes",
      "Natural stone instead of quartz",
      "Old wiring or pipes behind the walls, which we price in writing first",
    ],
    footnote: "Ranges, not quotes. Hidden conditions, permits, and finish choices still move the number. Your written quote gives the real figure line by line.",
  },

  quote: {
    title: "Tell us about the room",
    intro: "It takes about two minutes, and a person reads every one. There is no obligation.",
    unsure: "Not sure yet",
    timeline: {
      label: "When would you like work to start?",
      help: "An honest guess is fine. \"Still planning\" is a real answer.",
      options: ["As soon as possible", "1 to 3 months", "3 to 6 months", "6 months or later", "Still planning"],
    },
    budget: {
      label: "What budget are you planning around?",
      help: "A range is fine. This tells us what is realistic before anyone spends an afternoon on it.",
      options: [
        { label: "Under $40,000", upTo: 40_000 },
        { label: "$40,000 to $70,000", upTo: 70_000 },
        { label: "$70,000 to $100,000", upTo: 100_000 },
        { label: "$100,000 or more" },
      ],
      unsure: "Not sure yet, I want guidance",
    },
    cityExample: "Temecula or 92591",
    detailsHint: "What bothers you about the room today?",
    sourceHint: "Google, a neighbor, drove past a job",
    submit: "Plan my kitchen",
    privacy: "We use this to prepare your estimate and nothing else. No spam, no newsletters, and we never sell or share your information with lead brokers.",
    nextTitle: "What happens after you send this",
    next: [
      "You get a reply within one business day.",
      "A short call about the room and the budget.",
      "If it looks like a fit, we come and measure.",
    ],
    nextNote: "If your project is not a good fit for us, we will tell you that and point you to someone better suited. You will not be chased.",
  },

  faq: {
    title: "Asked before every project",
    note: "Anything not answered here, put it in the form and we will answer it straight.",
    items: [
      {
        q: "What does a kitchen cost?",
        a: "Most of ours run from $48,000 to $115,000. Size, cabinets and moving pipes make the difference. You see the full price, line by line, before you sign.",
      },
      {
        q: "How long are we without a kitchen?",
        a: "Six to twelve weeks, depending on size. We set up a sink, a counter and a place for the fridge in another room before we start.",
      },
      {
        q: "Do we pay for the drawings?",
        a: "There is a flat fee for the measured plan and drawings, quoted before we start them. It comes off the price if you build with us.",
      },
      {
        q: "Who pulls the permits?",
        a: "We do. We submit the drawings, meet the inspectors, and put the city's wait into the schedule.",
      },
    ],
  },

  packages: null,

  about: {
    title: "A small shop that only does two rooms",
    lead: "Doing the same two rooms every day is how the details get good.",
    body: [
      "The person who draws your kitchen is on site when it goes in. The crew is the same from demolition to the last drawer pull.",
      "We take a few projects at a time, and tell you the real start date, even when it is not the one you hoped for.",
    ],
    facts: [
      { label: "Based in", value: "Temecula, California" },
      { label: "Working in", value: "Temecula, Murrieta, Menifee and Fallbrook" },
      { label: "Hours", value: "Monday to Saturday, 8:00 to 5:00" },
      { label: "Reply time", value: "Within one business day" },
    ],
  },

  thanks: {
    title: "Got it. We will call you.",
    body: "We got your request. A person from our office will call you within one business day to ask a few questions and set a walkthrough. If we cannot reach you by phone, we will follow up by email the same day.",
    saveTitle: "Save our number",
    saveBody: "Add us to your contacts now so you recognize the call when it comes in.",
    urgentTitle: "If it is urgent",
    urgentBody: "If you have water damage, no working bathroom, or a job someone else walked off of, call the office directly and say it is urgent. We move those to the front.",
    prepTitle: "What to have ready for the call",
    prep: [
      "Rough measurements of the room, even paced out",
      "A few phone photos of the space as it is now",
      "Any saved pictures of what you are going for",
      "HOA rules, if your neighborhood has them",
    ],
    checklistTitle: "What to ask every contractor you talk to",
    checklistIntro: "You are probably getting other quotes. You should. Here is how to compare them fairly.",
    checklist: [
      "Is the quote line by line, or one number with allowances buried in it?",
      "What deposit are you asking for, and what does California allow?",
      "Who is my single point of contact once work starts?",
      "How do change orders work, and do I approve the cost before the work happens?",
      "Is the crew yours, or subcontracted out job by job?",
      "What warranty do I get in writing, and for how long?",
      "Who pulls the permits, and what happens if the city is slow?",
      "How often will I get an update, and in what form?",
      "What happens to my schedule if you find something behind a wall?",
      "Can I talk to someone whose job you finished recently?",
    ],
  },

  footer: {
    blurb: "Larkmoor Kitchen & Bath. Kitchens and bathrooms in Temecula, Murrieta, Menifee and Fallbrook.",
    credit: { label: "Site by Nifty Studio", href: "https://niftystudio.pages.dev/" },
  },
};
