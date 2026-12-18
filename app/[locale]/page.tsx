import { HomePage, homeMetadata } from "@/components/home-page"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  return homeMetadata((await params).locale)
}

export default async function LocaleHome({ params }: Props) {
  return <HomePage locale={(await params).locale} />
}
