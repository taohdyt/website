import Link from 'next/link'
import Image, { type ImageProps } from 'next/image'
import { MDXRemote, type MDXRemoteProps } from 'next-mdx-remote/rsc'
import { highlight } from 'sugar-high'
import React from 'react'
import { slugify, toPlainText } from 'app/lib/text'
import { cn, focusRing } from 'app/lib/utils'

const mdxLinkClass = cn(
  'underline decoration-neutral-600 transition-colors hover:text-accent',
  focusRing
)

function Table({
  data,
}: {
  data: { headers: React.ReactNode[]; rows: React.ReactNode[][] }
}) {
  const headers = data.headers.map((header, index) => (
    <th key={index}>{header}</th>
  ))
  const rows = data.rows.map((row, index) => (
    <tr key={index}>
      {row.map((cell, cellIndex) => (
        <td key={cellIndex}>{cell}</td>
      ))}
    </tr>
  ))

  return (
    <table>
      <thead>
        <tr>{headers}</tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  )
}

function CustomLink({
  href = '',
  children,
  className,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const classes = cn(mdxLinkClass, className)

  if (href.startsWith('/')) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href.startsWith('#')) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
      {...props}
    >
      {children}
    </a>
  )
}

function RoundedImage(props: ImageProps) {
  if (!props.fill && (props.width == null || props.height == null)) {
    throw new Error('MDX Image requires width and height, or fill.')
  }

  return (
    <Image
      className="rounded-lg"
      loading={props.priority ? undefined : 'lazy'}
      {...props}
      alt={props.alt}
    />
  )
}

function Code({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  const codeHTML = highlight(String(children ?? ''))
  return (
    <code
      className={className}
      dangerouslySetInnerHTML={{ __html: codeHTML }}
      {...props}
    />
  )
}

function createHeading(level: number) {
  const Heading = ({ children }: React.HTMLAttributes<HTMLElement>) => {
    const slug = slugify(toPlainText(children))
    return React.createElement(
      `h${level}`,
      { id: slug || undefined },
      slug
        ? React.createElement('a', {
            href: `#${slug}`,
            className:
              'anchor rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
            'aria-label': 'link to this section',
          })
        : null,
      children
    )
  }

  Heading.displayName = `Heading${level}`

  return Heading
}

const components = {
  h1: createHeading(1),
  h2: createHeading(2),
  h3: createHeading(3),
  h4: createHeading(4),
  h5: createHeading(5),
  h6: createHeading(6),
  Image: RoundedImage,
  a: CustomLink,
  code: Code,
  Table,
}

export function CustomMDX(props: MDXRemoteProps) {
  return (
    <MDXRemote
      {...props}
      components={{ ...components, ...(props.components || {}) }}
    />
  )
}
