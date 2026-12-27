import type { Metadata } from 'next'
import { BlogPosts } from 'app/components/posts'
import { Chrome } from 'app/components/chrome'
import { pageMetadata, parseSitePath } from 'app/lib/site'
import { cn, pageHeading } from 'app/lib/utils'

export const metadata: Metadata = pageMetadata({
  kind: 'website',
  title: 'blog',
  description: 'read my blog.',
  path: parseSitePath('/blog'),
})

export default function Page() {
  return (
    <>
      <section>
        <h1 className={cn('mb-8', pageHeading)}>blog</h1>
        <BlogPosts />
      </section>
      <Chrome />
    </>
  )
}
