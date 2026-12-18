import fs from "fs"
import path from "path"
import matter from "gray-matter"

// Post pages themselves are written after the build by scripts/generate-blog-pages.js.
const postsDirectory = path.join(process.cwd(), "content/blog")

export type Post = {
  slug: string
  title: string
  date: string
  excerpt: string
  coverImage: string
  content: string
}

function readPost(file: string): Post | null {
  try {
    const { data, content } = matter(fs.readFileSync(file, "utf8"))
    return {
      slug: path.basename(file).replace(/\.mdx?$/, ""),
      title: data.title || "",
      date: data.date || "",
      excerpt: data.excerpt || "",
      coverImage: data.coverImage || "",
      content,
    }
  } catch (error) {
    console.error(`Error reading post ${file}:`, error)
    return null
  }
}

/** All posts of a locale, newest first. */
export async function getAllPosts(locale: string): Promise<Post[]> {
  const localeDirectory = path.join(postsDirectory, locale)
  if (!fs.existsSync(localeDirectory)) return []

  return fs
    .readdirSync(localeDirectory)
    .filter((fileName) => /\.mdx?$/.test(fileName))
    .map((fileName) => readPost(path.join(localeDirectory, fileName)))
    .filter((post): post is Post => post !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}
