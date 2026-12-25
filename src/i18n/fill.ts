export type Values = Record<string, string | number>;

/** Puts values in a text: fill("{n} examples", { n: 3 }). */
export const fill = (text: string, values: Values = {}) =>
  text.replace(/\{(\w+)\}/g, (whole, name) => String(values[name] ?? whole));
