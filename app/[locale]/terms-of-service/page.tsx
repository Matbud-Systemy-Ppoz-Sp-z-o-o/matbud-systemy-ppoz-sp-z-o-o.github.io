import type { Metadata } from "next"
import { getDictionary } from "@/lib/dictionaries"
import { buildMetadata } from "@/lib/seo"
import { Breadcrumbs } from "@/components/structured-data"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const dict = await getDictionary(locale)

  return buildMetadata({
    title: `${dict.termsOfService.title} | ${dict.common.companyName}`,
    description: dict.termsOfService.introduction,
    locale,
    path: "terms-of-service",
    // Placeholder text only: keep it out of search results until the real terms are published.
    noindex: true,
  })
}

export default async function TermsOfServicePage({ params }: Props) {
  const { locale } = await params
  const dict = await getDictionary(locale)

  return (
    <section className="container py-12 md:py-24">
      <Breadcrumbs
        locale={locale}
        home={dict.breadcrumbs.home}
        crumbs={[{ name: dict.termsOfService.title, path: "terms-of-service" }]}
      />
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4">{dict.termsOfService.title}</h1>
          <p className="text-muted-foreground">
            {dict.termsOfService.lastUpdated}: {dict.termsOfService.lastUpdatedDate}
          </p>
        </div>

        {/* Introduction */}
        <div className="bg-card border rounded-lg p-6 md:p-8">
          <p className="text-lg leading-relaxed text-muted-foreground">{dict.termsOfService.introduction}</p>
        </div>
      </div>
    </section>
  )
}
