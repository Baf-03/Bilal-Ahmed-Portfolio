"use client";

import { useState } from "react";
import { ar } from "./ar";
import { de } from "./de";
import { en, type SiteCopy } from "./en";
import { es } from "./es";
import { hi } from "./hi";
import { ja } from "./ja";
import { ur } from "./ur";

export type { SiteCopy };

export const LANGS = ["en", "es", "de", "ar", "ur", "hi", "ja"] as const;
export type Lang = (typeof LANGS)[number];

const DICTS: Record<Lang, SiteCopy> = { en, es, de, ar, ur, hi, ja };

/** BCP 47 tags for Intl formatting. */
const LOCALES: Record<Lang, string> = {
  en: "en-GB",
  es: "es-ES",
  de: "de-DE",
  ar: "ar",
  ur: "ur-PK",
  hi: "hi-IN",
  ja: "ja-JP",
};

export const RTL_LANGS: ReadonlySet<Lang> = new Set(["ar", "ur"]);

export const isLang = (v: unknown): v is Lang => typeof v === "string" && (LANGS as readonly string[]).includes(v);

/** The visitor's saved language. Falls back to English when storage is empty, invalid or blocked. */
export function readLang(): Lang {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem("language");
    return isLang(saved) ? saved : "en";
  } catch {
    return "en";
  }
}

/**
 * Copy for the current language. Changing language reloads the page (see Navbar),
 * so reading once on mount is enough and every component stays in sync.
 * The layout only renders page content after mount, so there is no SSR mismatch.
 */
export function useSiteCopy() {
  const [lang] = useState<Lang>(readLang);
  return {
    t: DICTS[lang],
    lang,
    dir: (RTL_LANGS.has(lang) ? "rtl" : "ltr") as "rtl" | "ltr",
    locale: LOCALES[lang],
  };
}

/** Fills {placeholders}: fill("{n} of {total}", { n: 1, total: 4 }). */
export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (m, k) => (k in values ? String(values[k]) : m));
}

/** Formats an ISO date (yyyy-mm-dd) for the locale. Parsed as UTC so the day never shifts. */
export function formatDate(iso: string, locale: string, style: "medium" | "long" = "medium") {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat(locale, { dateStyle: style, timeZone: "UTC" }).format(new Date(Date.UTC(y, m - 1, d)));
}

/**
 * Splits text into word tokens for per-word animation. Japanese has no spaces,
 * so it is segmented with Intl.Segmenter; joined scripts (Arabic, Urdu, Devanagari)
 * are split on spaces only, never into letters, so shaping is preserved.
 */
export function splitWords(text: string, lang: Lang): { word: string; space: boolean }[] {
  if (lang === "ja" && typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const seg = new Intl.Segmenter("ja", { granularity: "word" });
    const out: { word: string; space: boolean }[] = [];
    for (const { segment } of seg.segment(text)) {
      if (!segment.trim()) continue;
      // punctuation (、。？！ etc.) must stay on the same line as the word before it
      if (/^\p{P}+$/u.test(segment) && out.length) out[out.length - 1].word += segment;
      else out.push({ word: segment, space: false });
    }
    return out;
  }
  const parts = text.split(" ").filter(Boolean);
  return parts.map((word, i) => ({ word, space: i < parts.length - 1 }));
}
