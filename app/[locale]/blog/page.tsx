import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { getDictionary } from "@/lib/dictionaries"
import { getAllPosts } from "@/lib/blog"
import { formatDate } from "@/lib/utils"
import { images } from "@/lib/company"
import { buildMetadata } from "@/lib/seo"
import { Breadcrumbs } from "@/components/structured-data"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const { blog } = await getDictionary(locale)

  return buildMetadata({ title: blog.title, description: blog.description, locale, path: "blog" })
}

export default async function BlogPage({ params }: Props) {
  const { locale } = await params
  const [dict, posts] = await Promise.all([getDictionary(locale), getAllPosts(locale)])

  return (
    <section className="container py-12 md:py-24">
      <Breadcrumbs
        locale={locale}
        home={dict.breadcrumbs.home}
        crumbs={[{ name: dict.breadcrumbs.blog, path: "blog" }]}
      />
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-4">{dict.blog.title}</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{dict.blog.description}</p>
      </div>
      {posts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-lg text-muted-foreground">{dict.blog.noPosts}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Card key={post.slug} className="overflow-hidden flex flex-col h-full">
              <div className="relative h-48 w-full">
                <Image
                  src={post.coverImage || images.placeholder}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="line-clamp-2">
                  <Link href={`/${locale}/blog/${post.slug}`} className="hover:underline">
                    {post.title}
                  </Link>
                </CardTitle>
                <CardDescription>{formatDate(post.date, locale)}</CardDescription>
              </CardHeader>
              <CardContent className="grow">
                <p className="line-clamp-3">{post.excerpt}</p>
              </CardContent>
              <CardFooter>
                <Link href={`/${locale}/blog/${post.slug}`} className="text-primary font-medium hover:underline">
                  {dict.blog.readMore}
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </section>
  )
}