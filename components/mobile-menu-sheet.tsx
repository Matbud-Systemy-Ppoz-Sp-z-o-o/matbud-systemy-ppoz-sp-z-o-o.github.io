"use client"

import type { RefObject } from "react"
import Link from "next/link"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import type { MobileMenuDictionary } from "@/components/mobile-menu"
import { mainNav, navLinks } from "@/lib/navigation"

export default function MobileMenuSheet({
  locale,
  dictionary,
  open,
  onOpenChange,
  triggerRef,
}: {
  locale: string
  dictionary: MobileMenuDictionary
  open: boolean
  onOpenChange: (open: boolean) => void
  triggerRef: RefObject<HTMLButtonElement | null>
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        // The trigger lives outside the lazily loaded Sheet, so return focus to it by hand.
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          triggerRef.current?.focus()
        }}
      >
        <SheetTitle className="sr-only">
          {dictionary.common.menu}
        </SheetTitle>
        <div className="flex flex-col gap-6 mt-8">
          {navLinks(mainNav, locale, dictionary.navigation).map(({ href, label }) => (
            <Link key={href} href={href} className="text-lg font-medium transition-colors hover:text-primary">
              {label}
            </Link>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  )
}
