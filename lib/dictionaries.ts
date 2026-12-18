import "server-only"
import { i18n } from "./i18n-config"
import type pl from "./dictionaries/pl.json"

/** The site's copy for one locale. Components take the slice they render, e.g. Dictionary["contact"]. */
export type Dictionary = typeof pl

const dictionaries: Record<string, () => Promise<Dictionary>> = {
  pl: () => import("./dictionaries/pl.json").then((module) => module.default),
  // en: () => import("./dictionaries/en.json").then((module) => module.default),
}

export async function getDictionary(locale: string): Promise<Dictionary> {
  return (dictionaries[locale] ?? dictionaries[i18n.defaultLocale])()
}
