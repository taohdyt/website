import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CustomMDX } from 'app/components/mdx'
import { Chrome } from 'app/components/chrome'
import {
  blogPostPath,
  formatDate,
  getBlogPost,
  getBlogPosts,
} from 'app/blog/utils'
import { isBlogSlug } from 'app/blog/slug'
import { serializeJsonLd } from 'app/lib/json-ld'
import { absoluteUrl, pageMetadata, resolveImageUrl, site } from 'app/lib/site'
import { pageHeading } from 'app/lib/utils'

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  if (!isBlogSlug(slug)) {
    return {}
  }

  const post = getBlogPost(slug)
  if (!post) {
    return {}
  }

  const { title, publishedAt, summary: description, image } = post.metadata

  return pageMetadata({
    kind: 'article',
    title,
    description,
    path: blogPostPath(post.slug),
    image,
    publishedTime: publishedAt,
  })
}

export default async function Blog({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  if (!isBlogSlug(slug)) {
    notFound()
  }

  const post = getBlogPost(slug)

  if (!post) {
    notFound()
  }

  const path = blogPostPath(post.slug)
  const image = resolveImageUrl(post.metadata.image)

  return (
    <>
      <section>
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd({
              '@context': 'https://schema.org',
              '@type': 'BlogPosting',
              headline: post.metadata.title,
              datePublished: post.metadata.publishedAt,
              dateModified: post.metadata.publishedAt,
              description: post.metadata.summary,
              image,
              url: absoluteUrl(path),
              author: {
                '@type': 'Person',
                name: site.name,
              },
            }),
          }}
        />
        <h1 className={pageHeading}>{post.metadata.title}</h1>
        <div className="mt-2 mb-8 text-sm text-muted-foreground">
          <time dateTime={post.metadata.publishedAt}>
            {formatDate(post.metadata.publishedAt)}
          </time>
        </div>
        <article className="prose">
          <CustomMDX source={post.content} />
        </article>
      </section>
      <Chrome />
    </>
  )
}
