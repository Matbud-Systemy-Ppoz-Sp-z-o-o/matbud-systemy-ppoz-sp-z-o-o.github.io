import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Shield, Bell, Droplets, FileCheck, Wrench, Building, MapPin, Phone, Mail } from "lucide-react"
import { getDictionary } from "@/lib/dictionaries"
import { getCities } from "@/lib/cities"
import { company, images, phoneHref } from "@/lib/company"
import { buildMetadata } from "@/lib/seo"
import { i18n } from "@/lib/i18n-config"
import { Breadcrumbs } from "@/components/structured-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ContactInfoItem } from "@/components/ui/contact-info-item"
import { StatList } from "@/components/stat-list"
import GoogleMapsClient from "@/components/google-maps-client"

type Props = { params: Promise<{ locale: string; city: string }> }

export const dynamicParams = false

// Only active locales get city pages; inactive ones get redirects (scripts/generate-locale-redirects.js).
export async function generateStaticParams() {
  const cities = await getCities()
  return i18n.locales.flatMap((locale) => cities.map((city) => ({ locale, city: city.slug })))
}

async function findCity(locale: string, slug: string) {
  // The locale selects the declined city names ("w Warszawie", "we Wrocławiu").
  return (await getCities(locale)).find((city) => city.slug === slug)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, city } = await params
  const cityData = await findCity(locale, city)
  if (!cityData) return {}

  // `conjugation` is the locative form with its preposition ("w Warszawie", "we Wrocławiu").
  const { name, conjugation } = cityData
  return buildMetadata({
    title: `Systemy przeciwpożarowe ${conjugation} | ${company.name}`,
    description: `Systemy przeciwpożarowe ${conjugation} i okolicach: montaż, serwis i konserwacja SSP, oddymiania oraz oświetlenia awaryjnego. Projekty, audyty i przeglądy ppoż. Ponad 30 lat doświadczenia.`,
    keywords: [
      "systemy przeciwpożarowe",
      "ochrona przeciwpożarowa",
      "instalacje ppoż",
      "serwis systemów przeciwpożarowych",
      "systemy sygnalizacji pożaru",
      "oddymianie",
      "oświetlenie awaryjne",
      "konserwacja ppoż",
      "audyt przeciwpożarowy",
      "certyfikacja ppoż",
    ].map((keyword) => `${keyword} ${name}`),
    locale,
    path: city,
    image: images.cities,
  })
}

// One icon per service card, in the order of dictionary.services.services.
const serviceIcons = [Shield, Droplets, Bell, FileCheck, Wrench, Building]

export default async function CityPage({ params }: Props) {
  const { locale, city } = await params
  const [dict, cityData] = await Promise.all([getDictionary(locale), findCity(locale, city)])
  if (!cityData) notFound()

  const { cityPage, contact, aboutUs } = dict
  const withCity = (text: string) => text.replace(/{city}/g, cityData.conjugation)

  const stats = [aboutUs.stats[0], aboutUs.stats[1], { value: "24/7", label: cityPage.support }]

  return (
    <>
      <Breadcrumbs
        locale={locale}
        home={dict.breadcrumbs.home}
        crumbs={[{ name: withCity(dict.breadcrumbs.cityPage), path: city }]}
      />
      <section className="bg-linear-to-r from-primary-dark to-primary dark:from-black/70 dark:via-black/50 dark:to-black/30 py-16 md:py-24 text-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <h1 className="text-4xl font-bold tracking-tight">
                {withCity(cityPage.title)}
              </h1>
              <p className="text-xl">{withCity(cityPage.intro)}</p>
              <div className="pt-4">
                <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100">
                  <Link href="#contact-form">
                    {withCity(cityPage.ctaButton)}
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative h-[400px] rounded-lg overflow-hidden shadow-lg">
              <Image
                src={images.cities}
                alt={`Systemy przeciwpożarowe ${cityData.conjugation} - ${company.name}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1400px) 50vw, 650px"
                className="object-cover"
                priority
                quality={30}
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-16 md:py-24 bg-muted/50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              {withCity(cityPage.servicesTitle)}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {withCity(cityPage.servicesDescription)}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {dict.services.services.map((service, index) => {
              const Icon = serviceIcons[index]
              return (
                <Card key={index} className="border-2 border-muted hover:border-primary/50 transition-colors h-full flex flex-col">
                  <CardHeader className="shrink-0">
                    <div className="mb-4"><Icon className="h-10 w-10 text-primary" /></div>
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                    <CardDescription className="text-sm">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground text-sm flex-1">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex}>{feature}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="text-center mt-12">
            <p className="text-lg text-muted-foreground italic max-w-3xl mx-auto">
              {dict.services.closingMessage}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-muted/50">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">{withCity(cityPage.whyChooseTitle)}</h2>
            <p className="text-lg mb-12 text-muted-foreground">{withCity(cityPage.whyChooseDescription)}</p>

            <StatList stats={stats} className="mb-12 text-left" />
          </div>
        </div>
      </section>

      <section id="contact-form" className="py-16 md:py-20">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">
                {withCity(cityPage.contactTitle)}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{cityPage.contactSubtitle}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              <div className="bg-card p-6 md:p-8 rounded-lg shadow-md border h-full flex flex-col">
                <h3 className="text-xl font-semibold mb-6">{contact.contactInfo.title}</h3>

                <div className="space-y-6">
                  <ContactInfoItem icon={MapPin} title={contact.contactInfo.addressTitle}>
                    <address className="not-italic text-muted-foreground">
                      {company.address.street}<br />
                      {company.address.postalCode} {company.address.city}
                    </address>
                  </ContactInfoItem>

                  <ContactInfoItem icon={Phone} title={contact.contactInfo.phoneTitle}>
                    <p className="text-muted-foreground">
                      <a href={phoneHref} className="hover:text-primary transition-colors duration-200">
                        {company.phone}
                      </a>
                    </p>
                  </ContactInfoItem>

                  <ContactInfoItem icon={Mail} title={contact.contactInfo.emailTitle}>
                    <p className="text-muted-foreground">
                      <a href={`mailto:${company.email}`} className="hover:text-primary transition-colors duration-200">
                        {company.email}
                      </a>
                    </p>
                  </ContactInfoItem>

                  <div className="mt-8">
                    <h4 className="font-medium mb-4">{contact.contactInfo.hoursTitle}</h4>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex justify-between">
                        <span>{contact.contactInfo.weekdays}</span>
                        <span>{contact.contactInfo.hours}</span>
                      </li>
                      <li className="flex justify-between">
                        <span>{contact.contactInfo.saturday} - {contact.contactInfo.sunday}</span>
                        <span>{contact.contactInfo.closed}</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="h-full">
                <GoogleMapsClient className="h-full" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
