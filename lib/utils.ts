import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

const dateLocales: Record<string, string> = { pl: "pl-PL", en: "en-US" }

/** A date like "17 grudnia 2026" in the page's language. */
export function formatDate(dateString: string, locale: string): string {
  return new Date(dateString).toLocaleDateString(dateLocales[locale] ?? "pl-PL", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
