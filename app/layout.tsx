import type { ReactNode } from "react"
import type { Metadata } from "next"
import { Archivo, Inter } from "next/font/google"
import { getDictionary } from "@/lib/dictionaries"
import { i18n } from "@/lib/i18n-config"
import { buildMetadata, organizationSchema, webSiteSchema } from "@/lib/seo"
import { JsonLd } from "@/components/structured-data"

import "@/app/globals.css"

// Display face — sturdy, engineered grotesk for headings/wordmark.
// latin-ext covers Polish diacritics (ą ć ę ł ń ó ś ź ż).
const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-archivo",
  display: "swap",
})

// Body face — neutral, highly legible humanist sans.
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
})

export async function generateMetadata(): Promise<Metadata> {
  const { common } = await getDictionary(i18n.defaultLocale)

  return {
    ...buildMetadata({
      title: common.defaultTitle,
      description: common.defaultDescription,
      keywords: common.keywords,
    }),
    title: {
      default: common.defaultTitle,
      template: common.titleTemplate,
    },
    authors: [{ name: common.companyName }],
    creator: common.companyName,
    manifest: "/site.webmanifest",
    icons: {
      icon: "/favicon.ico",
      shortcut: "/favicon-16x16.png",
      apple: "/apple-touch-icon.png",
    },
  }
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pl" className={`${archivo.variable} ${inter.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before first paint so there's no flash of the wrong theme. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");document.documentElement.classList.add(t==="light"?"light":t==="system"&&!matchMedia("(prefers-color-scheme: dark)").matches?"light":"dark")}catch(e){document.documentElement.classList.add("dark")}`,
          }}
        />
        <JsonLd schema={organizationSchema()} />
        <JsonLd schema={webSiteSchema()} />
      </head>
      <body>{children}</body>
    </html>
  )
}

