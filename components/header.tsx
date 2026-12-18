"use client"

import Link from "next/link"
import Image from "next/image"
import { LanguageSwitcher } from "@/components/language-switcher"
import { ThemeToggle } from "@/components/theme-toggle"
import MobileMenu from "@/components/mobile-menu"
import type { Dictionary } from "@/lib/dictionaries"
import { mainNav, navLinks, type NavLabels } from "@/lib/navigation"

/** Header is a client component: it gets only the copy it renders, not the whole dictionary. */
export interface HeaderDictionary {
  navigation: NavLabels
  common: Pick<Dictionary["common"], "companyName" | "companyNameShort" | "themeToggle" | "menu">
}

const navLink =
  "relative text-sm font-medium text-foreground/80 transition-colors hover:text-primary after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-200 hover:after:scale-x-100"

export function Header({ locale, dictionary }: { locale: string; dictionary: HeaderDictionary }) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-sm supports-backdrop-filter:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href={`/${locale}`} className="flex items-center gap-2 rounded-sm">
          <Image src="/logo.svg" alt={dictionary.common.companyName} width={37} height={40} priority />
          <span className="font-display font-bold text-xl tracking-tight hidden sm:inline-block">{dictionary.common.companyNameShort}</span>
        </Link>

        <nav className="hidden md:flex gap-7">
          {navLinks(mainNav, locale, dictionary.navigation).map(({ href, label }) => (
            <Link key={href} href={href} className={navLink}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle label={dictionary.common.themeToggle} />
          <LanguageSwitcher locale={locale} />
          <MobileMenu locale={locale} dictionary={dictionary} />
        </div>
      </div>
    </header>
  )
}
