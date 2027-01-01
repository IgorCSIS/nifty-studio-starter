/**
 * Recolors the house style to a client's two brand colors.
 *
 * The page, the enamel buttons and the badge were all designed in one navy
 * and one terracotta. A client color replaces the hue and the strength of its
 * family. It may make the family darker and never lighter, which keeps light
 * text readable on every button, and dark text on every panel, whatever color
 * the client brings. A bright yellow therefore arrives as a deep ochre.
 */
export type Family = "primary" | "accent";
export type Swatches = { primary: string; accent: string };

type Lch = { l: number; c: number; h: number };

/** The two colors the parts were rendered in. */
export const HOUSE: Swatches = { primary: "#0B1F33", accent: "#C2410C" };

const toLinear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const toGamma = (v: number) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);

export function rgbToLch(r: number, g: number, b: number): Lch {
  const [lr, lg, lb] = [toLinear(r), toLinear(g), toLinear(b)];
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return {
    l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    c: Math.hypot(A, B),
    h: ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360,
  };
}

function lchToLinear({ l, c, h }: Lch): [number, number, number] {
  const a = c * Math.cos((h * Math.PI) / 180);
  const b = c * Math.sin((h * Math.PI) / 180);
  const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S,
    -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S,
    -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S,
  ];
}

/** Back to 0..1 sRGB. A color the screen cannot show loses strength, never lightness. */
export function lchToRgb(lch: Lch): [number, number, number] {
  let c = lch.c;
  for (let i = 0; i < 14; i++) {
    const rgb = lchToLinear({ ...lch, c });
    if (rgb.every((v) => v >= -0.002 && v <= 1.002)) break;
    c *= 0.92;
  }
  return lchToLinear({ ...lch, c }).map((v) => toGamma(Math.min(1, Math.max(0, v)))) as [number, number, number];
}

function parse(hex: string): [number, number, number] {
  const clean = hex.trim().replace(/^#/, "");
  if (!/^[0-9a-f]{6}$/i.test(clean)) throw new Error(`"${hex}" is not a six-digit color such as #0B1F33`);
  return [0, 2, 4].map((i) => parseInt(clean.slice(i, i + 2), 16) / 255) as [number, number, number];
}

const format = (rgb: readonly number[]) =>
  `#${rgb.map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("")}`;

export type Turn = { hue: number; strength: number; depth: number };

/** How far a family has to turn, how much stronger it gets, and how much darker. */
export function turn(family: Family, brand: Swatches): Turn {
  const from = rgbToLch(...parse(HOUSE[family]));
  const to = rgbToLch(...parse(brand[family]));
  // A gray has no real hue, so it only takes the strength down.
  const hue = to.c < 0.012 ? 0 : ((to.h - from.h + 540) % 360) - 180;
  return { hue, strength: Math.min(1.7, to.c / from.c), depth: Math.max(0.75, Math.min(1, to.l / from.l)) };
}

export const isUnturned = ({ hue, strength, depth }: Turn): boolean =>
  Math.abs(hue) < 0.01 && Math.abs(strength - 1) < 0.001 && depth > 0.999;

export const applyTurn = ({ l, c, h }: Lch, by: Turn) => lchToRgb({ l: l * by.depth, c: c * by.strength, h: h + by.hue });

/** One house color, moved into the client's palette. */
export function recolor(hex: string, family: Family, brand: Swatches): string {
  const by = turn(family, brand);
  return isUnturned(by) ? hex.toLowerCase() : format(applyTurn(rgbToLch(...parse(hex)), by));
}

/** WCAG contrast between two hex colors. */
export function contrast(a: string, b: string): number {
  const lum = (hex: string) => {
    const [r, g, bl] = parse(hex).map(toLinear);
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
