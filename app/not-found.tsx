import type { Metadata } from 'next'
import Link from 'next/link'
import { textLink } from 'app/lib/utils'

export const metadata: Metadata = {
  title: 'page not found',
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return (
    // The only page without nav/footer links (content pages render
    // <Chrome /> themselves — see app/layout.tsx): the title sits top-left
    // like every other page title, and the back link pins to the bottom-left
    // corner with the same safe-area inset wrapper the nav uses on home.
    <section className="flex flex-1 flex-col">
      <h1 className="mb-8 text-2xl leading-[1.1] font-medium tracking-tight text-balance text-white">
        page not found
      </h1>
      <div className="mt-auto pb-[max(1rem,env(safe-area-inset-bottom))]">
        <Link href="/" className={textLink}>
          back
        </Link>
      </div>
    </section>
  )
}
