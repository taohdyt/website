# Personal website

## Development

Install dependencies and start the development server:

```bash
pnpm install
pnpm dev
```

Use Node.js 24 or later and the pnpm version declared in `package.json`.

## Configuration

The canonical site origin defaults to `https://taohdyt.dev` (the production
custom domain). Set `SITE_URL` in the environment to override it, for example on a
staging deployment. This value is used consistently for metadata, sitemap entries,
RSS links, and structured data.

## Verification

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

GitHub Actions runs all four checks on pull requests and pushes to `main`.
