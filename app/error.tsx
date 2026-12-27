'use client'

import { cn, pageHeading, safeAreaBottom, textLink } from 'app/lib/utils'

export default function Error({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <section className="flex flex-1 flex-col">
      <h1 className={cn('mb-8', pageHeading)}>something went wrong</h1>
      <div className={cn('mt-auto', safeAreaBottom)}>
        <button type="button" onClick={reset} className={textLink}>
          try again
        </button>
      </div>
    </section>
  )
}
