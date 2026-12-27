# Personal website

## Development

Install dependencies and start the development server:

```bash
pnpm install
pnpm dev
```

Use Node.js 24 or later and the pnpm version declared in `package.json`.

## Configuration

The canonical site origin defaults to `https://taohdyt.dev`, the production
custom domain. Set `SITE_URL` in the environment to override it, for example on a
staging deployment. Metadata, sitemap entries, RSS links, and structured data
use this origin.

## Verification

```bash
pnpm format
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

`pnpm format` rewrites files with Prettier. The other commands check the tree
without rewriting it.

GitHub Actions runs format check, lint, typecheck, test, and build on pull
requests and pushes to `main`.
