import type { Metadata } from 'next'
import { GithubIcon, RssIcon, XIcon } from 'app/components/icons'
import { Navbar } from 'app/components/nav'
import { pageSocialMetadata, rssAlternate, site } from 'app/lib/site'
import { cn, textLink } from 'app/lib/utils'

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
    ...rssAlternate,
  },
  ...pageSocialMetadata({
    title: site.name,
    description: site.description,
    path: '/',
  }),
}

const socialLinks = [
  { href: '/rss', label: 'rss', external: false, Icon: RssIcon },
  { href: 'https://x.com/taohdyt', label: 'x', external: true, Icon: XIcon },
  {
    href: 'https://github.com/taohdyt',
    label: 'github',
    external: true,
    Icon: GithubIcon,
  },
] as const

export default function Page() {
  return (
    <>
      {/* home intro breaks after "nothing else." — "who knows." drops to its
          own line with rss/x/github continuing to its right; the nav alone
          sits at the bottom (pb inset mirrors the page edge). */}
      <section className="flex flex-1 flex-col justify-center">
        <h1 className="sr-only">taohdyt</h1>
        <p className="leading-relaxed">
          {`hi, i'm tao. learner, nothing else.`}
          <br />
          {`who knows.`}{' '}
          {socialLinks.map((link, index) => (
            <span key={link.href}>
              <a
                className={cn(textLink, 'inline-flex items-center gap-1 no-underline')}
                href={link.href}
                {...(link.external
                  ? { rel: 'noopener noreferrer', target: '_blank' }
                  : {})}
              >
                <link.Icon />
                <span className="underline decoration-neutral-600">{link.label}</span>
              </a>
              {index < socialLinks.length - 1 ? ', ' : '.'}
            </span>
          ))}
        </p>
      </section>
      <div className="pb-[max(1rem,env(safe-area-inset-bottom))]">
        <Navbar />
      </div>
    </>
  )
}
