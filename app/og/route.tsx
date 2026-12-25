import { ImageResponse } from 'next/og'
import { site } from 'app/lib/site'

const MAX_TITLE_LENGTH = 80

function resolveTitle(value: string | null) {
  const title = value?.replace(/\s+/g, ' ').trim() || site.title
  return title.slice(0, MAX_TITLE_LENGTH)
}

export function GET(request: Request) {
  const url = new URL(request.url)
  const title = resolveTitle(url.searchParams.get('title'))

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          height: '100%',
          alignItems: 'flex-start',
          justifyContent: 'center',
          backgroundColor: '#121212',
          color: '#f5f5f5',
          padding: '80px',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 28,
            letterSpacing: '-0.02em',
            color: '#b9b9b9',
            marginBottom: 24,
          }}
        >
          {site.name}
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 64,
            fontWeight: 600,
            letterSpacing: '-0.04em',
            lineHeight: 1.1,
          }}
        >
          {title}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
