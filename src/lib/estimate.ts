/** Shared by the page and the estimator script, so both say the same thing. */
export const money = (n: number): string => `$${n.toLocaleString("en-US")}`;

export const rangeNote = (project: string, finish: string, size: string, region: string): string =>
  `${project}, ${finish} finish. ${size}. Planning range for ${region}, not a quote.`;
