import type { Metadata } from 'next'
import { Chrome } from 'app/components/chrome'
import { pageSocialMetadata, rssAlternate } from 'app/lib/site'

export const metadata: Metadata = {
  title: 'work',
  description: 'things i have worked on.',
  alternates: {
    canonical: '/work',
    ...rssAlternate,
  },
  ...pageSocialMetadata({
    title: 'work',
    description: 'things i have worked on.',
    path: '/work',
  }),
}

export default function Page() {
  return (
    <>
      <section>
        <h1 className="mb-8 text-2xl leading-[1.1] font-medium tracking-tight text-white">
          work
        </h1>
      </section>
      <Chrome />
    </>
  )
}
