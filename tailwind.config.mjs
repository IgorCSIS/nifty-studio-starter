import { brand } from "./src/data/brand.ts";
import { recolor } from "./src/lib/color.ts";

/** House colors, moved into the client's palette. See src/lib/color.ts. */
const ink = (hex) => recolor(hex, "primary", brand.colors);
const ember = (hex) => recolor(hex, "accent", brand.colors);

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  theme: {
    extend: {
      /**
       * Three families of color: the client's primary as ink, a warm sand
       * neutral that the renders stand on, and the client's accent.
       * `npm run check` measures the pairings that carry text.
       */
      colors: {
        ink: {
          900: ink("#05111D"), // deepest: footer, hero band base
          800: ink("#0B1F33"), // body text on light, primary dark surface
          700: ink("#163049"), // raised surface inside dark bands
          600: ink("#2C4A66"), // hairline on navy, lead paragraph on light
          500: ink("#36516E"), // muted text on light (5.4:1 on the ground color)
        },
        // The renders stand on this exact color, so the page uses it too.
        ground: { DEFAULT: "#E2D0BE", light: "#EBDFCF" },
        // Enamel and dark panels, lit from the upper left.
        enamel: {
          lit: ink("#1F456B"),
          panel: ink("#1D3F60"),
          mid: ink("#14304B"),
          low: ink("#102740"),
          rail: ink("#14283C"),
          glow: ink("#3E6C98"),
          key: ink("#1C4163"),
        },
        glaze: { lit: ember("#C9562A"), low: ember("#8E2C0C") },
        sand: {
          50: "#FFFDFA", // form fields, elevated cards
          100: "#FAF7F2", // text on navy
          200: "#F2ECE2", // recessed panels
          300: "#E4DBCC", // decorative hairlines only, never a control boundary
          400: "#C9BCA6", // muted text ON navy (8.92:1 on ink-800)
        },
        ember: {
          500: ember("#D97706"), // dark backgrounds only
          600: ember("#C2410C"), // primary CTA fill, accent on light (4.85:1)
          700: ember("#9A3208"), // CTA hover, accent links (6.93:1)
        },
        // Accent text on navy. ember-600 is only 3.22:1 there, so dark
        // sections use this lighter amber instead (7.12:1).
        accentDark: "#E39A3C",
        line: {
          DEFAULT: "#E4DBCC", // decorative only (1.28:1)
          strong: "#94836C", // control boundaries (3.43:1) per WCAG 1.4.11
        },
        success: { DEFAULT: "#145A3F", line: "#2E7D5B", bg: "#EDF3EF" },
        danger: { DEFAULT: "#A0152F", line: "#C0284A", bg: "#FBEEF0" },
      },

      fontFamily: {
        display: [brand.fonts.display, "Iowan Old Style", "Georgia", "serif"],
        sans: [brand.fonts.body, "-apple-system", "Segoe UI", "Helvetica", "Arial", "sans-serif"],
      },

      // Fluid from a 380px viewport to 1440px, then locked.
      fontSize: {
        display: ["clamp(2.5rem,1.693rem + 3.396vw,4.75rem)", { lineHeight: "1.04", letterSpacing: "-0.021em" }],
        h2: ["clamp(2.375rem,1.6rem + 2.7vw,3.75rem)", { lineHeight: "1.02", letterSpacing: "-0.032em" }],
        h3: ["clamp(1.375rem,1.241rem + 0.566vw,1.75rem)", { lineHeight: "1.26", letterSpacing: "-0.010em" }],
        lead: ["clamp(1.125rem,1.035rem + 0.377vw,1.375rem)", { lineHeight: "1.55", letterSpacing: "-0.005em" }],
        body: ["clamp(1rem,0.955rem + 0.189vw,1.125rem)", { lineHeight: "1.65", letterSpacing: "0em" }],
        small: ["clamp(0.875rem,0.853rem + 0.094vw,0.9375rem)", { lineHeight: "1.55", letterSpacing: "0.002em" }],
        label: ["clamp(0.75rem,0.728rem + 0.094vw,0.8125rem)", { lineHeight: "1.1", letterSpacing: "0.13em" }],
      },

      borderRadius: { card: "0.75rem", panel: "1.25rem", field: "0.5rem" },

      // No spring, no bounce, no overshoot. A builder's site that boings has
      // lost the argument before the copy is read.
      transitionTimingFunction: {
        settle: "cubic-bezier(0.22,1,0.36,1)", // things arriving
        hover: "cubic-bezier(0.4,0,0.2,1)", // state under the cursor
        draw: "cubic-bezier(0.65,0,0.35,1)", // anything whose length changes
      },
      transitionDuration: { 140: "140ms", 320: "320ms", 420: "420ms", 560: "560ms", 640: "640ms" },

      spacing: { section: "3.5rem", "section-lg": "7rem" },
      maxWidth: { content: "72rem" },
    },
  },
  plugins: [],
};
