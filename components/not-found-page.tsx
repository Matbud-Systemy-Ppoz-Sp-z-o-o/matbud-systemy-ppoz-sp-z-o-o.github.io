import { getDictionary } from "@/lib/dictionaries"
import { i18n } from "@/lib/i18n-config"
import { NotFoundLink } from "@/components/not-found-link"

// not-found pages receive no params, so the copy comes from the default locale.
export async function NotFoundPage() {
  const { notFound } = await getDictionary(i18n.defaultLocale)

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <h1 className="text-6xl font-bold text-primary mb-6">404</h1>
      <h2 className="text-3xl font-semibold mb-4">{notFound.title}</h2>
      <p className="text-xl text-muted-foreground mb-8 max-w-md">{notFound.description}</p>
      <NotFoundLink className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-md font-medium transition-colors">
        {notFound.backHome}
      </NotFoundLink>
    </div>
  )
}
