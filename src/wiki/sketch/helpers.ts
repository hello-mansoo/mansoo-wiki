import type { WikiLang } from "./model.ts";

export const ID = /^[A-Za-z0-9가-힣_-]{1,24}$/;
export const num = (v: unknown, min: number, max: number) => typeof v === "number" && Number.isFinite(v) && v >= min && v <= max;
export const text = (v: unknown, max: number) => typeof v === "string" && v.trim().length > 0 && v.length <= max;

/** A picture's words, in the page's language. */
export const T = (lang: WikiLang, ko: string, en: string) => (lang === "en" ? en : ko);
export const marks = (list: string[]) => list.map((n) => `==${n}==`).join(", ");

/** The entry a page names in a registry. Names come from JSON, so only the registry's own names count. */
export const entryOf = <Entry>(registry: Record<string, Entry>, name: unknown): Entry | undefined =>
  typeof name === "string" && Object.prototype.hasOwnProperty.call(registry, name) ? registry[name] : undefined;
export const namesOf = (registry: object) => Object.keys(registry).join("|");
