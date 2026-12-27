import type { Metadata } from 'next'
import { Chrome } from 'app/components/chrome'
import { pageMetadata, parseSitePath } from 'app/lib/site'
import { cn, pageHeading } from 'app/lib/utils'

export const metadata: Metadata = pageMetadata({
  kind: 'website',
  title: 'work',
  description: 'things i have worked on.',
  path: parseSitePath('/work'),
})

export default function Page() {
  return (
    <>
      <section>
        <h1 className={cn('mb-8', pageHeading)}>work</h1>
      </section>
      <Chrome />
    </>
  )
}
