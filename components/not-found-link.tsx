"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { i18n, isLocale } from "@/lib/i18n-config"

/** Links to the home page of the locale in the current URL, or of the default locale. */
export function NotFoundLink({ children, className }: { children: ReactNode; className?: string }) {
  const firstSegment = usePathname()?.split("/")[1] ?? ""
  const locale = isLocale(firstSegment) ? firstSegment : i18n.defaultLocale

  return (
    <Link href={`/${locale}`} className={className}>
      {children}
    </Link>
  )
}
