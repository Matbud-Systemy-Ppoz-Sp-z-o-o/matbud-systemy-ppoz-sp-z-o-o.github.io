import type { ReactNode } from "react"
import { notFound } from "next/navigation"
import { SiteShell } from "@/components/site-shell"
import { i18n, isLocale } from "@/lib/i18n-config"

export function generateStaticParams() {
  return i18n.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  return <SiteShell locale={locale}>{children}</SiteShell>
}
