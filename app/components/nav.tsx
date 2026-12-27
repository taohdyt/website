'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn, focusRing } from 'app/lib/utils'

const navItems = [
  { href: '/', name: 'home' },
  { href: '/work', name: 'work' },
  { href: '/blog', name: 'blog' },
] as const

function isActivePath({ pathname, href }: { pathname: string; href: string }) {
  if (href === '/') {
    return pathname === '/'
  }

  return pathname === href || pathname.startsWith(`${href}/`)
}

export function Navbar() {
  const pathname = usePathname()

  return (
    // Chrome renders this nav as the last block of main. Links stack one
    // per line, about 2px between labels. -ml-1 cancels each link's px-1
    // so labels align with page titles.
    <nav aria-label="Main" className="mt-auto -ml-1 pt-8" id="nav">
      <div className="flex flex-col items-start">
        {navItems.map(({ href, name }) => {
          const isActive = isActivePath({ pathname, href })

          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'relative flex px-1 py-px align-middle underline decoration-neutral-600 transition-colors hover:text-accent',
                focusRing,
                isActive && 'text-accent',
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
