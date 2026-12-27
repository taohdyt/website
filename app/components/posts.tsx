import Link from 'next/link'
import { blogPostPath, formatDate, getBlogPosts } from 'app/blog/utils'
import { cn, focusRing } from 'app/lib/utils'

export function BlogPosts() {
  const posts = getBlogPosts()

  if (posts.length === 0) {
    return null
  }

  return (
    <div>
      {/* getBlogPosts returns posts sorted newest-first. */}
      {posts.map((post) => (
        <Link
          key={post.slug}
          className={cn(
            'mb-4 flex min-w-0 flex-col space-y-1 transition-colors hover:text-accent',
            focusRing,
          )}
          href={blogPostPath(post.slug)}
        >
          <div className="flex w-full min-w-0 flex-col space-x-0 md:flex-row md:space-x-2">
            <p className="min-w-[100px] shrink-0 text-sm text-muted-foreground tabular-nums md:text-[16px]">
              <time dateTime={post.metadata.publishedAt}>
                {formatDate(post.metadata.publishedAt)}
              </time>
            </p>
            <p className="tracking-tight underline decoration-neutral-600 transition-colors hover:text-accent">
              {post.metadata.title}
            </p>
          </div>
        </Link>
      ))}
    </div>
  )
}
