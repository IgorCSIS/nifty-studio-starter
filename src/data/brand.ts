/**
 * Everything that belongs to the client, in one file: the words, the prices,
 * the two colors, the fonts and the pictures.
 *
 * To start a client site: edit this file, replace art/mark.svg, and run
 * `npm run dev`. Then `npm run check` lists anything that still belongs to
 * the sample brand. src/data/types.ts explains each field.
 *
 * Ridgeview Remodeling is fictional. Its prices are typical East County San
 * Diego ranges, so a real client needs their own numbers.
 */
import type { Brand } from "./types";

export const brand: Brand = {
  // Who they are. The phone, email and cities here feed every page, the form,
  // and what search engines read.
  business: {
    name: "Ridgeview Remodeling",
    lockup: ["Ridgeview", "Remodeling"],
    shortName: "Ridgeview",
    description: "Kitchen, bathroom, ADU, and whole-home remodels in El Cajon, La Mesa, Santee, Alpine, and Rancho San Diego. Fixed-price quotes and weekly updates.",
    phone: "(619) 555-0180",
    email: "hello@ridgeviewremodeling.example",
    hours: "Monday to Friday, 7:30 to 4:00",
    hoursCode: "Mo-Fr 07:30-16:00",
    region: "East County",
    address: { city: "El Cajon", state: "CA", stateName: "California" },
    cities: ["El Cajon", "La Mesa", "Santee", "Alpine", "Rancho San Diego"],
    serviceAreaNote: "Our crews live here, so we know the local inspectors, the permit desks, and the older housing stock.",
    schemaType: "GeneralContractor",
    // The license line for the footer, such as "CSLB #123456". Never invent one.
    license: null,
  },

  // Set this whole block to null for a real client.
  demo: {
    short: "Demo site",
    body: "Ridgeview Remodeling is a fictional company, used to show the Nifty Studio starter kit.",
    footer: "Ridgeview Remodeling is a fictional brand. This site is a sample built by Igor Lima of Nifty Studio.",
    search: "Fictional business. This is a demonstration site built by Igor Lima of Nifty Studio, not a real contractor. Ridgeview Remodeling does not exist, holds no license, and has never built anything.",
    link: { label: "See who built it", href: "https://niftystudio.pages.dev/" },
  },

  // The client's two colors. The page, the badge, the buttons and the drag knob
  // and the sample rooms are all recolored from these. Deep colors work best.
  // Light ones are taken down so that text stays readable.
  colors: { primary: "#0B1F33", accent: "#C2410C" },

  // Headings and body text. `stylesheet` must load both families.
  fonts: {
    display: "Fraunces",
    body: "Libre Franklin",
    displaySettings: "\"opsz\" 144, \"SOFT\" 50, \"WONK\" 0",
    stylesheet: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT,WONK@9..144,500..700,0..100,0&family=Libre+Franklin:wght@400;500;600&display=swap",
  },

  seo: {
    title: "Kitchen & Bath Remodel in El Cajon | Ridgeview Remodeling",
    description: "Kitchen, bathroom, ADU, and whole-home remodels in El Cajon, La Mesa, Santee, Alpine, and Rancho San Diego. Fixed-price quotes and weekly updates.",
  },

  // Get a key at web3forms.com with the inbox that should receive the leads.
  // PUBLIC_WEB3FORMS_ACCESS_KEY in the environment wins over this one.
  form: { accessKey: "YOUR_WEB3FORMS_ACCESS_KEY" },

  // Links that start with # go to a section of the home page.
  nav: [
    { label: "Services", href: "#services" },
    { label: "Reviews", href: "#reviews" },
    { label: "Process", href: "#process" },
    { label: "Estimate", href: "#estimate" },
    { label: "FAQ", href: "#faq" },
  ],

  cta: { label: "Get my free quote", button: "tape" },

  hero: {
    place: "East County San Diego",
    headline: "Remodels that finish on schedule and on budget",
    sub: "Kitchens, bathrooms, ADUs, and whole homes. You get a written scope, a fixed price, a start date we keep, and one crew until it is done.",
    secondary: { label: "See our projects", href: "#projects", button: "print" },
    alt: "A model home with an upper studio, a terracotta wall, olive trees, and a pool, shown from dawn to dusk.",
    resting: 2,
    dialLabel: "Time of day",
    // One picture is fine. Two or more of the same view turn on the dial.
    stops: [
      {
        name: "Dawn",
        wide: "pictures/hero/house-dawn.webp",
        tall: "pictures/hero/house-dawn-phone.webp",
        sky: "#d9cfce",
      },
      {
        name: "Noon",
        wide: "pictures/hero/house-noon.webp",
        tall: "pictures/hero/house-noon-phone.webp",
        sky: "#e4e1dd",
      },
      {
        name: "Golden hour",
        wide: "pictures/hero/house-golden.webp",
        tall: "pictures/hero/house-golden-phone.webp",
        sky: "#d1bba8",
      },
      {
        name: "Dusk",
        wide: "pictures/hero/house-dusk.webp",
        tall: "pictures/hero/house-dusk-phone.webp",
        sky: "#0a2037",
        night: true,
      },
    ],
  },

  trust: ["Based in East County", "Licensed & insured (demo)", "Our own crews", "Fixed-price quotes"],

  // Each service carries its own picture, prices and estimator ranges.
  // Add, remove or reorder them and the page, the form and the estimator follow.
  services: {
    title: "Four things, done properly",
    intro: "The crew that starts your project is the crew that finishes it. Drag each picture to see the room before and after. These are demonstration models, not client photos.",
    items: [
      {
        id: "kitchen",
        name: "Kitchen remodels",
        body: "We take kitchens down to the studs and put them back better. Cabinets, counters, plumbing, electrical, and finish work, handled by one crew on one schedule.",
        prices: [{ range: "$45,000 to $110,000" }],
        shown: "Open-wall kitchen, El Cajon. Load-bearing wall out, island in, all new electrical. Nine weeks.",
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
          afterAlt: "After: the wall is gone, with navy cabinets, a stone island with three stools, open shelves, and an oak floor.",
        },
        estimate: {
          key: "Kitchen",
          project: "Kitchen remodel",
          picture: "made/rooms/kitchen-after-800.webp",
          sizes: [
            {
              label: "Compact, under 120 sq ft",
              ranges: [
                { min: 45_000, max: 60_000, timeline: "6 to 8 weeks" },
                { min: 60_000, max: 85_000, timeline: "7 to 9 weeks" },
                { min: 85_000, max: 110_000, timeline: "8 to 10 weeks" },
              ],
            },
            {
              label: "Standard, 120 to 200 sq ft",
              ranges: [
                { min: 55_000, max: 75_000, timeline: "7 to 9 weeks" },
                { min: 75_000, max: 100_000, timeline: "8 to 10 weeks" },
                { min: 95_000, max: 130_000, timeline: "9 to 12 weeks" },
              ],
            },
            {
              label: "Large, over 200 sq ft",
              ranges: [
                { min: 70_000, max: 95_000, timeline: "8 to 10 weeks" },
                { min: 95_000, max: 125_000, timeline: "9 to 12 weeks" },
                { min: 120_000, max: 160_000, timeline: "10 to 14 weeks" },
              ],
            },
          ],
        },
      },
      {
        id: "bathroom",
        name: "Bathroom remodels",
        body: "Full rebuilds, from waterproofing and tile to vanities and glass. Most of our bathrooms are done in three to five weeks, not three to five months.",
        prices: [{ range: "$25,000 to $60,000" }],
        shown: "Hall bath rebuild, La Mesa. Taken to the studs, new waterproofing, curbless shower, new venting. Four weeks.",
        includes: ["Shower pan and waterproofing", "Tile, vanity and glass", "Layout changes and new venting"],
        button: { kind: "tile", label: "Price a bathroom" },
        picture: {
          style: "scene",
          folder: "made/rooms/bath",
          beforeAlt: "Before: a bathroom with pink tile, a tub behind a curtain, and a small oak vanity.",
          afterAlt: "After: a walk-in shower in terracotta tile behind clear glass, and a floating double vanity with round mirrors.",
        },
        estimate: {
          key: "Bathroom",
          project: "Bathroom remodel",
          picture: "made/rooms/bath-after-800.webp",
          sizes: [
            {
              label: "Powder room",
              ranges: [
                { min: 18_000, max: 28_000, timeline: "2 to 3 weeks" },
                { min: 25_000, max: 38_000, timeline: "3 to 4 weeks" },
                { min: 35_000, max: 50_000, timeline: "3 to 5 weeks" },
              ],
            },
            {
              label: "Hall bath",
              ranges: [
                { min: 25_000, max: 40_000, timeline: "3 to 4 weeks" },
                { min: 35_000, max: 50_000, timeline: "3 to 5 weeks" },
                { min: 45_000, max: 60_000, timeline: "4 to 6 weeks" },
              ],
            },
            {
              label: "Primary bath",
              ranges: [
                { min: 35_000, max: 50_000, timeline: "4 to 5 weeks" },
                { min: 48_000, max: 65_000, timeline: "4 to 6 weeks" },
                { min: 60_000, max: 85_000, timeline: "5 to 7 weeks" },
              ],
            },
          ],
        },
      },
      {
        id: "adu",
        name: "ADUs and garage conversions",
        body: "Detached, attached, or in the garage you already have. We handle the plans, the city submittals, and the build, so you are not chasing permits on your own.",
        prices: [{ range: "From $150,000", note: "garage conversion" }, { range: "From $250,000", note: "detached" }],
        shown: "Garage to ADU, Santee. 480 square feet with a kitchenette, full bath, and its own entry.",
        includes: [
          "Plans and city submittals",
          "Detached builds and garage conversions",
          "Utility runs, kitchenette and full bath",
        ],
        button: { kind: "door", label: "Price an ADU" },
        picture: {
          style: "scene",
          folder: "made/rooms/garage",
          beforeAlt: "Before: a garage with open studs, storage shelves, a workbench, and a bicycle.",
          afterAlt: "After: a small home with a kitchenette, a sofa, a bed, and glass doors where the garage door was.",
        },
        estimate: {
          key: "ADU",
          project: "ADU or garage conversion",
          picture: "made/rooms/garage-after-800.webp",
          sizes: [
            {
              label: "Garage conversion",
              ranges: [
                { min: 150_000, max: 190_000, timeline: "5 to 7 months, including permitting" },
                { min: 180_000, max: 230_000, timeline: "5 to 8 months, including permitting" },
                { min: 220_000, max: 280_000, timeline: "6 to 8 months, including permitting" },
              ],
            },
            {
              label: "Detached, 400 to 600 sq ft",
              ranges: [
                { min: 250_000, max: 320_000, timeline: "6 to 8 months, including permitting" },
                { min: 300_000, max: 380_000, timeline: "6 to 9 months, including permitting" },
                { min: 360_000, max: 450_000, timeline: "7 to 10 months, including permitting" },
              ],
            },
            {
              label: "Detached, 600 to 900 sq ft",
              ranges: [
                { min: 300_000, max: 380_000, timeline: "7 to 9 months, including permitting" },
                { min: 360_000, max: 450_000, timeline: "7 to 10 months, including permitting" },
                { min: 430_000, max: 540_000, timeline: "8 to 11 months, including permitting" },
              ],
            },
          ],
        },
      },
      {
        id: "wholehome",
        name: "Whole-home remodels",
        body: "Bigger projects with a real plan. We phase the work so your house stays livable where possible, and we tell you upfront when it will not be.",
        prices: [{ range: "From $80,000" }],
        shown: "For example, a 1970s ranch in Rancho San Diego: floors, kitchen, two baths, and full rewiring, phased over five months.",
        includes: [
          "Floor plan and structural changes",
          "Rewiring, repiping and heating",
          "Floors, kitchen and baths in one plan",
        ],
        button: { kind: "switch", label: "Price a whole home" },
        picture: { style: "band", wide: "made/rooms/whole-home.webp", tall: "made/rooms/whole-home-phone.webp" },
        estimate: {
          key: "Whole home",
          project: "Whole-home remodel",
          picture: "pictures/hero/house-golden-phone.webp",
          sizes: [
            {
              label: "Kitchen and one bath",
              ranges: [
                { min: 80_000, max: 120_000, timeline: "3 to 4 months" },
                { min: 110_000, max: 160_000, timeline: "3 to 5 months" },
                { min: 150_000, max: 210_000, timeline: "4 to 6 months" },
              ],
            },
            {
              label: "Most rooms, house stays livable",
              ranges: [
                { min: 140_000, max: 200_000, timeline: "4 to 5 months" },
                { min: 180_000, max: 260_000, timeline: "4 to 6 months" },
                { min: 240_000, max: 340_000, timeline: "5 to 7 months" },
              ],
            },
            {
              label: "Full house, down to systems",
              ranges: [
                { min: 200_000, max: 280_000, timeline: "5 to 6 months" },
                { min: 260_000, max: 360_000, timeline: "5 to 7 months" },
                { min: 340_000, max: 480_000, timeline: "6 to 8 months" },
              ],
            },
          ],
        },
      },
    ],
  },

  // Real reviews only for a real client. Until there are some, set this to null.
  reviews: {
    title: "What homeowners say",
    sample: true,
    note: "Sample reviews. Ridgeview Remodeling is a demo brand, and the reviews below are written examples for this demo site, not real customer feedback.",
    items: [
      {
        name: "Homeowner",
        city: "La Mesa",
        project: "Bathroom remodel",
        body: "They gave us a fixed price and a finish date, and they hit both. The crew was the same three guys every day. When they found old galvanized pipe behind the shower, they showed me, priced it, and waited for my okay.",
      },
      {
        name: "Homeowner",
        city: "Santee",
        project: "Kitchen remodel",
        body: "Our kitchen took eight weeks, which is exactly what the quote said. We had a temporary sink in the laundry room the whole time. I got a written update every Friday, so I never had to chase anyone for an answer.",
      },
      {
        name: "Homeowner",
        city: "El Cajon",
        project: "Detached ADU",
        body: "We built a detached ADU for my mother. Permitting took longer than anyone wanted, but they told us that upfront and kept us posted every step. The build itself ran on schedule. She moved in two weeks after final inspection.",
      },
      {
        name: "Homeowner",
        city: "Alpine",
        project: "Whole-home remodel",
        body: "We had been burned by a contractor who vanished with our deposit. Ridgeview showed us the payment schedule tied to milestones before we signed. We never paid ahead of the work. That alone made the whole thing easier to sleep through.",
      },
    ],
  },

  process: {
    title: "Three steps, and you know where you stand at each one",
    intro: "The part most people dread is not the construction. It is being left in the dark. Here is exactly what happens and when.",
    steps: [
      {
        icon: "visit",
        name: "Call and walkthrough",
        body: "Call us and we set a walkthrough at your house. We measure, look at what is behind the walls, and listen.",
        deliverable: "A same-week visit and a straight answer on the rough cost range.",
      },
      {
        icon: "quote",
        name: "Written quote",
        body: "You get a line-item quote with the scope, the materials, the price, and the start date. No vague allowances buried in the total.",
        deliverable: "The full quote in writing within five business days.",
      },
      {
        icon: "build",
        name: "Build",
        body: "One crew, one lead, one schedule posted in your house. You get a written update every Friday, including anything that slipped and why.",
        deliverable: "A weekly written update and a phone number a person actually answers.",
      },
    ],
  },

  estimator: {
    title: "See a range before you write",
    intro: "Most contractor sites will not put a number anywhere. Pick the project, the finish, and a rough size, and get an honest planning range.",
    finishes: [
      { label: "Essential", note: "Solid materials, clean work, no specialty upgrades." },
      { label: "Custom", note: "The finish most of our East County jobs land on." },
      { label: "Architectural", note: "Higher-spec cabinets, tile, and detailing." },
    ],
    startFinish: 1,
    moversTitle: "What moves the number",
    movers: [
      "Moving plumbing or gas lines rather than reusing what is there",
      "Taking out a wall that turns out to be load bearing",
      "Cabinet and tile tier, which can swing a kitchen by $20,000 on its own",
      "Permits and any structural engineering the city asks for",
      "What we find once the walls are open, which we price in writing before touching it",
    ],
    footnote: "Ranges, not quotes. Hidden conditions, permits, and finish choices still move the number. Your written quote gives the real figure line by line.",
  },

  quote: {
    title: "Tell us about your project",
    intro: "About two minutes. Marcus reads every request himself, so you will not get an autoresponder. There is no obligation and we will not put you on a call list.",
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
        { label: "Under $30,000", upTo: 30_000 },
        { label: "$30,000 to $60,000", upTo: 60_000 },
        { label: "$60,000 to $100,000", upTo: 100_000 },
        { label: "$100,000 to $150,000", upTo: 150_000 },
        { label: "$150,000 or more" },
      ],
      unsure: "Not sure yet, I want guidance",
    },
    cityExample: "El Cajon or 92019",
    detailsHint: "Rooms, rough size, and anything that worries you.",
    sourceHint: "Google, a neighbor, drove past a job",
    submit: "Get my free quote",
    privacy: "We use this to prepare your estimate and nothing else. No spam, no newsletters, and we never sell or share your information with lead brokers.",
    nextTitle: "What happens after you send this",
    next: [
      "You get a reply within one business day, usually the same afternoon.",
      "A short phone call about scope and budget. No sales visit yet.",
      "If it looks like a fit, we walk the space and send a fixed-price quote.",
    ],
    nextNote: "If your project is not a good fit for us, we will tell you that and point you to someone better suited. You will not be chased.",
  },

  faq: {
    title: "The things people ask before they call",
    note: "Anything not answered here, put it in the form and we will answer it straight.",
    items: [
      {
        q: "What does a remodel actually cost?",
        a: "It depends on size and finish level, so here are honest ranges for East County. Bathrooms usually run $25,000 to $60,000. Kitchens run $45,000 to $110,000. Garage conversions start around $150,000 and detached ADUs around $250,000. Your quote gives the real number, line by line, before you sign anything.",
      },
      {
        q: "How long will it take?",
        a: "Bathrooms run three to five weeks. Kitchens run six to ten weeks. ADUs run five to eight months including permitting, which is the slowest part and the part we cannot fully control. Whole-home projects vary. Your quote names a start date and a finish date.",
      },
      {
        q: "Do I need permits, and who pulls them?",
        a: "Yes, most of this work needs a permit, and we pull it. We prepare the drawings, submit to the city or county, and meet the inspectors. Permit timelines are set by the jurisdiction, not by us, so we build that wait into the schedule instead of hiding it.",
      },
      {
        q: "Can we live in the house while you work?",
        a: "Usually yes. For a single bathroom or kitchen, we seal off the work area, run dust containment, and keep one path clean. For a kitchen we set up a temporary sink and counter. For whole-home work, we will tell you honestly if you should move out.",
      },
      {
        q: "How does the payment schedule work?",
        a: "Payments follow the work, not the calendar. A deposit to start, then progress payments tied to completed milestones like demo, rough-in, inspection, and finish. You never pay for work that has not happened. The final payment comes after your punch list is closed out.",
      },
      {
        q: "What happens if it goes over budget or over schedule?",
        a: "Two things cause overruns. You change your mind, or we open a wall and find something bad. Changes go through a written change order you approve before we touch it. Hidden conditions get priced the same way. Nothing gets added to your bill without your signature.",
      },
    ],
  },

  // Shown on the services page. Set to null to leave it out.
  packages: {
    title: "Three ways a project usually starts",
    intro: "These are planning ranges. The written quote is the number that counts.",
    items: [
      {
        name: "One bathroom",
        price: "$25,000 to $60,000",
        timeline: "Three to five weeks",
        body: "A single bath, taken to the studs and rebuilt, with a tight written scope.",
        includes: ["On-site measure and written range", "Fixed-price quote before demolition", "Weekly written update"],
      },
      {
        name: "Full kitchen",
        price: "$45,000 to $110,000",
        timeline: "Six to ten weeks",
        body: "A kitchen rebuilt around how the house is used, walls included.",
        includes: [
          "Layout, lighting and finish plan",
          "Permits handled for you",
          "One lead from demolition to punch list",
        ],
      },
      {
        name: "ADU",
        price: "From $150,000",
        timeline: "Five to eight months",
        body: "A garage conversion or a detached unit with its own entry.",
        includes: ["Plans and city submittals", "Payments tied to milestones", "A finish date named in the quote"],
      },
    ],
  },

  // The about page. Set to null to leave it and its links out.
  about: {
    title: "One lead, one schedule, one phone that gets answered",
    lead: "The person who measures your house is the person who runs your job.",
    body: [
      "Marcus walks every project before a price goes out, and stays on it until the punch list is closed. The crew is our own, so the people you meet in week one are the people you see in week eight.",
      "You get the scope, the price and the start date in writing. When something behind a wall changes the plan, you see it, you get a price for it, and nothing moves until you sign.",
    ],
    facts: [
      { label: "Based in", value: "El Cajon, California" },
      { label: "Working in", value: "El Cajon, La Mesa, Santee, Alpine and Rancho San Diego" },
      { label: "Hours", value: "Monday to Friday, 7:30 to 4:00" },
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
    blurb: "Ridgeview Remodeling. Kitchens, bathrooms, ADUs, and whole-home remodels in East County San Diego. Serving El Cajon, La Mesa, Santee, Alpine, and Rancho San Diego.",
    credit: { label: "Site by Nifty Studio", href: "https://niftystudio.pages.dev/" },
  },
};
