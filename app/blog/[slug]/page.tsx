import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CustomMDX } from 'app/components/mdx'
import { Chrome } from 'app/components/chrome'
import { formatDate, getBlogPost, getBlogPosts } from 'app/blog/utils'
import { serializeJsonLd } from 'app/lib/json-ld'
import { absoluteUrl, defaultOgImage, rssAlternate, site } from 'app/lib/site'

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
  const post = getBlogPost(slug)
  if (!post) {
    return {}
  }

  const {
    title,
    publishedAt: publishedTime,
    summary: description,
    image,
  } = post.metadata
  const ogImage = image
    ? absoluteUrl(image)
    : absoluteUrl(defaultOgImage())

  return {
    title,
    description,
    alternates: {
      canonical: `/blog/${post.slug}`,
      ...rssAlternate,
    },
    openGraph: {
      title,
      description,
      type: 'article',
      publishedTime,
      url: `${site.url}/blog/${post.slug}`,
      siteName: site.name,
      locale: site.locale,
      images: [
        {
          url: ogImage,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  }
}

export default async function Blog({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getBlogPost(slug)

  if (!post) {
    notFound()
  }

  const image = post.metadata.image
    ? absoluteUrl(post.metadata.image)
    : absoluteUrl(defaultOgImage())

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
              url: `${site.url}/blog/${post.slug}`,
              author: {
                '@type': 'Person',
                name: site.name,
              },
            }),
          }}
        />
        <h1 className="title text-2xl leading-[1.1] font-medium tracking-tight text-balance text-white">
          {post.metadata.title}
        </h1>
        <div className="mt-2 mb-8 flex items-center justify-between text-sm">
          <p className="text-sm text-muted-foreground">
            <time dateTime={post.metadata.publishedAt}>
              {formatDate(post.metadata.publishedAt)}
            </time>
          </p>
        </div>
        <article className="prose">
          <CustomMDX source={post.content} />
        </article>
      </section>
      <Chrome />
    </>
  )
}
