import type { Metadata } from 'next'
import { BlogPosts } from 'app/components/posts'
import { Chrome } from 'app/components/chrome'
import { pageSocialMetadata, rssAlternate } from 'app/lib/site'

export const metadata: Metadata = {
  title: 'blog',
  description: 'read my blog.',
  alternates: {
    canonical: '/blog',
    ...rssAlternate,
  },
  ...pageSocialMetadata({
    title: 'blog',
    description: 'read my blog.',
    path: '/blog',
  }),
}

export default function Page() {
  return (
    <>
      <section>
        <h1 className="mb-8 text-2xl leading-[1.1] font-medium tracking-tight text-white">
          blog
        </h1>
        <BlogPosts />
      </section>
      <Chrome />
    </>
  )
}
