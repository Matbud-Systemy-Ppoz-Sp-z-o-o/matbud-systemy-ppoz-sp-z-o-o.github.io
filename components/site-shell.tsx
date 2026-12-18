import type { ReactNode } from "react"
import dynamic from "next/dynamic"
import { ThemeProvider } from "@/components/theme-provider"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/structured-data"
import { getDictionary } from "@/lib/dictionaries"
import { getCities } from "@/lib/cities"
import { localBusinessSchema } from "@/lib/seo"

const CookieConsent = dynamic(() => import("@/components/cookie-consent").then((mod) => mod.CookieConsent))

/** Header, footer, theme and cookie banner around every page of a locale. */
export async function SiteShell({ locale, children }: { locale: string; children: ReactNode }) {
  const [dict, cities] = await Promise.all([getDictionary(locale), getCities(locale)])
  const { companyName, companyNameShort, themeToggle, menu } = dict.common

  return (
    <ThemeProvider>
      <JsonLd schema={localBusinessSchema(locale)} />
      <Header
        locale={locale}
        dictionary={{ navigation: dict.navigation, common: { companyName, companyNameShort, themeToggle, menu } }}
      />
      <main>{children}</main>
      <Footer locale={locale} dictionary={dict} cities={cities} />
      <CookieConsent dictionary={dict.cookieConsent} />
    </ThemeProvider>
  )
}
