'use client'

import { textLink } from 'app/lib/utils'

export default function Error({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <section className="flex flex-1 flex-col">
      <h1 className="mb-8 text-2xl leading-[1.1] font-medium tracking-tight text-balance text-white">
        something went wrong
      </h1>
      <div className="mt-auto pb-[max(1rem,env(safe-area-inset-bottom))]">
        <button type="button" onClick={reset} className={textLink}>
          try again
        </button>
      </div>
    </section>
  )
}
