import { Navbar } from './nav'
import { safeAreaBottom } from 'app/lib/utils'

// The nav closes every content page. mt-auto on this wrapper pins it to
// the bottom-left of short pages. See app/layout.tsx. rss, x, and github
// live on the home page only, so this wrapper has no footer. The 404 page
// renders without Chrome.
export function Chrome() {
  return (
    <div className={`mt-auto ${safeAreaBottom}`}>
      <Navbar />
    </div>
  )
}
