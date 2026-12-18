import type { Dictionary } from "./dictionaries"

type NavKey = "services" | "about" | "blog" | "careers" | "contact"

const routes: Record<NavKey, string> = {
  services: "#services",
  about: "#about",
  blog: "/blog",
  careers: "/careers",
  contact: "#contact",
}

/** Main menu entries, in display order. */
export const mainNav: NavKey[] = ["services", "about", "blog", "careers", "contact"]

/** The footer's quick links leave out the blog. */
export const footerNav: NavKey[] = ["services", "about", "careers", "contact"]

export type NavLabels = Pick<Dictionary["navigation"], NavKey>

export function navLinks(keys: NavKey[], locale: string, labels: NavLabels) {
  return keys.map((key) => ({ href: `/${locale}${routes[key]}`, label: labels[key] }))
}
