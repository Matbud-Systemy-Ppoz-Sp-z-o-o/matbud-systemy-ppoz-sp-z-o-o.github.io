// Company facts shared by pages, structured data and the map. Visible copy lives in the dictionaries.
export const baseUrl = "https://matbud.net"

export const company = {
  legalName: "Matbud Systemy Ppoż. Sp. z o.o.",
  name: "Matbud Systemy Ppoż.",
  logo: `${baseUrl}/logo_pelne_tlo_w_tarczy.svg`,
  address: {
    street: "Słocin 36F",
    postalCode: "62-065",
    city: "Grodzisk Wielkopolski",
  },
  geo: { latitude: 52.2276, longitude: 16.3654 },
  phone: "+48 61 448 10 28",
  email: "matbud@m-so.pl",
  careersEmail: "praca@matbud.net",
} as const

/** The phone number in the form a tel: link needs. */
export const phoneHref = `tel:${company.phone.replace(/\s/g, "")}`

/** Absolute URL of a page in the given locale, e.g. pageUrl("pl", "blog"). */
export function pageUrl(locale: string, path = "") {
  return `${baseUrl}/${locale}${path ? `/${path}` : ""}`
}

export const images = {
  hero: `${baseUrl}/images/gallery/hero.webp`,
  cities: `${baseUrl}/images/gallery/cities.webp`,
  about: `${baseUrl}/images/gallery/ONas.webp`,
  placeholder: `${baseUrl}/placeholder.svg`,
} as const
