import type { Metadata } from "next"
import { Breadcrumbs } from "@/components/structured-data"
import Hero from "@/components/hero"
import Services from "@/components/services"
import AboutUs from "@/components/about-us"
import Gallery from "@/components/gallery"
import LatestBlogs from "@/components/latest-blogs"
import Contact from "@/components/contact"
import { getDictionary } from "@/lib/dictionaries"
import { buildMetadata } from "@/lib/seo"

export async function homeMetadata(locale: string): Promise<Metadata> {
  const { common } = await getDictionary(locale)
  return buildMetadata({
    title: `${common.companyName} | ${common.pageTitle}`,
    description: common.pageDescription,
    keywords: common.keywords,
    locale,
  })
}

/** The home page sections, shared by "/" and "/{locale}". */
export async function HomePage({ locale }: { locale: string }) {
  const dict = await getDictionary(locale)

  return (
    <>
      <Breadcrumbs locale={locale} home={dict.breadcrumbs.home} />
      <Hero dictionary={dict.hero} />
      <Services dictionary={dict.services} />
      <AboutUs dictionary={dict.aboutUs} />
      <Gallery dictionary={{ ...dict.gallery, companyNameShort: dict.common.companyNameShort }} />
      <LatestBlogs locale={locale} dictionary={dict.latestBlogs} />
      <Contact dictionary={dict.contact} />
    </>
  )
}
