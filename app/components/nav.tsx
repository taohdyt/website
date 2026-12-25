'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn, focusRing } from 'app/lib/utils'

const navItems = [
  { href: '/', name: 'home' },
  { href: '/work', name: 'work' },
  { href: '/blog', name: 'blog' },
] as const

function isActivePath(pathname: string, href: string) {
  if (href === '/') {
    return pathname === '/'
  }

  return pathname === href || pathname.startsWith(`${href}/`)
}

export function Navbar() {
  const pathname = usePathname()

  return (
    // Rendered inside <Chrome />'s bottom wrapper as the last block of <main>.
    // Links stack one per line, ~2px between labels; -ml-1 cancels each link's
    // px-1 so labels align flush with page titles.
    <nav aria-label="Main" className="-ml-1 mt-auto pt-8" id="nav">
      <div className="flex flex-col items-start">
        {navItems.map(({ href, name }) => {
          const isActive = isActivePath(pathname, href)

          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'relative flex align-middle px-1 py-px underline decoration-neutral-600 transition-colors hover:text-accent',
                focusRing,
                isActive && 'text-accent'
              )}
            >
              {name}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
