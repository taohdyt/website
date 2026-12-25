import { Navbar } from './nav'

// The nav closes every content page; mt-auto on this wrapper pins it to the
// bottom-left of short pages (see app/layout.tsx). rss/x/github live on the
// home page only, so there is no footer here. The 404 page intentionally
// renders without any of this.
export function Chrome() {
  return (
    <div className="mt-auto pb-[max(1rem,env(safe-area-inset-bottom))]">
      <Navbar />
    </div>
  )
}
