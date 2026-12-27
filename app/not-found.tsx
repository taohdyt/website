import type { Metadata } from 'next'
import Link from 'next/link'
import { cn, pageHeading, safeAreaBottom, textLink } from 'app/lib/utils'

export const metadata: Metadata = {
  title: 'page not found',
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return (
    // This page has no nav. Content pages render Chrome themselves. See
    // app/layout.tsx. The title sits top-left like every other page title.
    // The back link pins to the bottom-left corner with the same safe-area
    // inset wrapper the nav uses.
    <section className="flex flex-1 flex-col">
      <h1 className={cn('mb-8', pageHeading)}>page not found</h1>
      <div className={cn('mt-auto', safeAreaBottom)}>
        <Link href="/" className={textLink}>
          back
        </Link>
      </div>
    </section>
  )
}
