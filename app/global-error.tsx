'use client'

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en" style={{ colorScheme: 'dark' }}>
      <body
        style={{
          margin: 0,
          minHeight: '100dvh',
          background: '#121212',
          color: '#f5f5f5',
          fontFamily: 'sans-serif',
          paddingTop: 'max(1rem, env(safe-area-inset-top))',
          paddingRight: 'max(1rem, env(safe-area-inset-right))',
          paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
          paddingLeft: 'max(1rem, env(safe-area-inset-left))',
        }}
      >
        <style>{`
          .global-error-retry {
            background: transparent;
            border: 0;
            color: inherit;
            cursor: pointer;
            font: inherit;
            padding: 0;
            text-decoration: underline;
            text-decoration-color: #525252;
          }
          .global-error-retry:hover {
            color: #b9b9b9;
          }
          .global-error-retry:focus-visible {
            outline: none;
            border-radius: 0.375rem;
            box-shadow: 0 0 0 2px #121212, 0 0 0 4px #b9b9b9;
          }
        `}</style>
        <h1>something went wrong</h1>
        <button type="button" onClick={reset} className="global-error-retry">
          try again
        </button>
      </body>
    </html>
  )
}
