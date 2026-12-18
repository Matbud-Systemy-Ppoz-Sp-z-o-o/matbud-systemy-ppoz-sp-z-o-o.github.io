import { pageUrl } from "@/lib/company"
import { breadcrumbSchema } from "@/lib/seo"

/** Renders a schema.org object as a JSON-LD script tag. */
export function JsonLd({ schema }: { schema: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
}

/**
 * Breadcrumb trail for a page, starting at the locale's home page.
 * Each crumb gives its path below the locale ("blog", "careers/123").
 */
export function Breadcrumbs({
  locale,
  home,
  crumbs = [],
}: {
  locale: string
  home: string
  crumbs?: Array<{ name: string; path: string }>
}) {
  const items = [
    { name: home, url: pageUrl(locale) },
    ...crumbs.map((crumb) => ({ name: crumb.name, url: pageUrl(locale, crumb.path) })),
  ]
  return <JsonLd schema={breadcrumbSchema(items)} />
}
