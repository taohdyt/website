import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import {
  GithubIcon,
  RssIcon,
  XIcon,
  type IconProps,
} from 'app/components/icons'
import { Chrome } from 'app/components/chrome'
import { pageMetadata, parseSitePath, site } from 'app/lib/site'
import { cn, textLink } from 'app/lib/utils'

export const metadata: Metadata = pageMetadata({
  kind: 'inherited',
  path: parseSitePath('/'),
  socialTitle: site.name,
  socialDescription: site.description,
})

type SocialLink = {
  href: string
  label: string
  Icon: (props: IconProps) => ReactNode
} & ({ kind: 'internal' } | { kind: 'external' })

const socialLinks: SocialLink[] = [
  { kind: 'internal', href: '/rss', label: 'rss', Icon: RssIcon },
  { kind: 'external', href: 'https://x.com/taohdyt', label: 'x', Icon: XIcon },
  {
    kind: 'external',
    href: 'https://github.com/taohdyt',
    label: 'github',
    Icon: GithubIcon,
  },
]

export default function Page() {
  return (
    <>
      {/* The home intro breaks after "nothing else." The next line is
          "who knows." with rss, x, and github to its right. Chrome puts
          the nav at the bottom with the same safe-area padding as the
          page edge. */}
      <section className="flex flex-1 flex-col justify-center">
        <h1 className="sr-only">{site.name}</h1>
        <p className="leading-relaxed">
          {`hi, i'm tao. learner, nothing else.`}
          <br />
          {`who knows.`}{' '}
          {socialLinks.map((link, index) => (
            <span key={link.href}>
              <a
                className={cn(
                  textLink,
                  'inline-flex items-center gap-1 no-underline',
                )}
                href={link.href}
                {...(link.kind === 'external'
                  ? { rel: 'noopener noreferrer', target: '_blank' }
                  : {})}
              >
                <link.Icon />
                <span className="underline decoration-neutral-600">
                  {link.label}
                </span>
              </a>
              {index < socialLinks.length - 1 ? ', ' : '.'}
            </span>
          ))}
        </p>
      </section>
      <Chrome />
    </>
  )
}
