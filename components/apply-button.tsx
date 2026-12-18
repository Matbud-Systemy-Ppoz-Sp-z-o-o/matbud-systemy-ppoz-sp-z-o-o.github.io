import type { ReactNode } from "react"
import { Button, type ButtonProps } from "@/components/ui/button"
import { company } from "@/lib/company"

/** Opens the visitor's mail app with an application for the given job. */
export function ApplyButton({
  jobTitle,
  children,
  size,
  className,
}: {
  jobTitle: string
  children: ReactNode
  size?: ButtonProps["size"]
  className?: string
}) {
  const subject = encodeURIComponent(`Aplikacja na stanowisko: ${jobTitle}`)

  return (
    <Button asChild size={size} className={className}>
      <a href={`mailto:${company.careersEmail}?subject=${subject}`}>{children}</a>
    </Button>
  )
}
