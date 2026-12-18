import { HomePage, homeMetadata } from "@/components/home-page"
import { SiteShell } from "@/components/site-shell"
import { i18n } from "@/lib/i18n-config"

// "/" renders the default locale's home page directly (static export can't redirect).
export function generateMetadata() {
  return homeMetadata(i18n.defaultLocale)
}

export default function RootPage() {
  return (
    <SiteShell locale={i18n.defaultLocale}>
      <HomePage locale={i18n.defaultLocale} />
    </SiteShell>
  )
}
