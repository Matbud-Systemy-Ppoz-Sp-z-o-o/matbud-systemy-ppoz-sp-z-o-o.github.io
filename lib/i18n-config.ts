// scripts/active-locales.js reads this file as text: keep `defaultLocale` and `locales` on these lines.
export const i18n = {
  defaultLocale: "pl",
  locales: ["pl"/*, "en"*/],
}

export type Locale = (typeof i18n)["locales"][number]

export function isLocale(value: string): value is Locale {
  return (i18n.locales as readonly string[]).includes(value)
}
