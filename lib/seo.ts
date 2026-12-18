import type { Metadata } from "next"
import { i18n } from "./i18n-config"
import { baseUrl, company, images, pageUrl } from "./company"

export { baseUrl }

const organizationId = `${baseUrl}/#organization`
const websiteId = `${baseUrl}/#website`

/** Schema.org wants the phone number dash-separated: +48-61-448-10-28. */
const schemaPhone = company.phone.replace(/\s/g, "-")

const description =
  "Profesjonalne systemy przeciwpożarowe, instalacja SSP, oddymianie, oświetlenie awaryjne. Serwis, konserwacja i audyty PPOŻ w całej Polsce."

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: company.address.street,
  addressLocality: company.address.city,
  postalCode: company.address.postalCode,
  addressCountry: "PL",
}

const offeredServices: Array<[name: string, description: string]> = [
  ["Systemy Sygnalizacji Pożaru (SSP)", "Instalacja i serwis systemów sygnalizacji pożaru"],
  ["Systemy Oddymiania", "Instalacja i serwis systemów oddymiania"],
  ["Oświetlenie Awaryjne", "Instalacja i serwis oświetlenia awaryjnego"],
  ["Konserwacja Systemów PPOŻ", "Regularna konserwacja i serwis systemów przeciwpożarowych"],
  ["Audyty Przeciwpożarowe", "Profesjonalne audyty bezpieczeństwa przeciwpożarowego"],
]

interface MetadataConfig {
  title: string
  description: string
  keywords?: string[]
  locale?: string
  /** Path below the locale, without slashes: "" for the home page, "blog", "careers/123". */
  path?: string
  image?: string
  noindex?: boolean
}

export function buildMetadata({
  title,
  description,
  keywords,
  locale = i18n.defaultLocale,
  path = "",
  image = images.hero,
  noindex = false,
}: MetadataConfig): Metadata {
  const url = pageUrl(locale, path)

  return {
    // Titles that already name the company skip the layout's "| Matbud ..." template, so the brand isn't repeated.
    title: title.includes("Matbud") ? { absolute: title } : title,
    description,
    keywords: keywords?.join(", "),
    alternates: {
      canonical: url,
      ...(i18n.locales.length > 1 && {
        languages: Object.fromEntries(i18n.locales.map((loc) => [loc, pageUrl(loc, path)])),
      }),
    },
    openGraph: {
      type: "website",
      locale: locale === "pl" ? "pl_PL" : "en_US",
      url,
      title,
      description,
      siteName: company.name,
      // Social networks don't render SVG previews, so this defaults to the hero photo.
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: {
      index: !noindex,
      follow: true,
      googleBot: {
        index: !noindex,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  }
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: company.legalName,
    alternateName: company.name,
    url: baseUrl,
    logo: company.logo,
    description,
    address: postalAddress,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: schemaPhone,
      contactType: "customer service",
      email: company.email,
      areaServed: "PL",
      availableLanguage: ["Polish"],
    },
    foundingDate: "1993",
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      minValue: 10,
      maxValue: 50,
    },
  }
}

export function localBusinessSchema(locale: string) {
  const polish = locale === "pl"
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${baseUrl}/#localbusiness`,
    parentOrganization: { "@id": organizationId },
    name: company.legalName,
    image: company.logo,
    description: polish
      ? description
      : "Professional fire protection systems, SSP installation, smoke extraction, emergency lighting. Service, maintenance and PPOŻ audits throughout Poland.",
    address: postalAddress,
    geo: {
      "@type": "GeoCoordinates",
      ...company.geo,
    },
    telephone: schemaPhone,
    email: company.email,
    url: baseUrl,
    priceRange: "$$",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "16:00",
      },
    ],
    areaServed: {
      "@type": "Country",
      name: "Poland",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: polish ? "Usługi przeciwpożarowe" : "Fire protection services",
      itemListElement: offeredServices.map(([name, description]) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name, description },
      })),
    },
  }
}

export interface BreadcrumbItem {
  name: string
  url: string
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      // Match the canonical (trailing-slash) URLs.
      item: item.url.endsWith("/") ? item.url : `${item.url}/`,
    })),
  }
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: company.name,
    alternateName: company.legalName,
    url: baseUrl,
    inLanguage: "pl-PL",
    publisher: { "@id": organizationId },
  }
}
