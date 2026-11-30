# devOS Web Deployment

## GitHub Pages

devOS is deployed to GitHub Pages via workflow (`.github/workflows/` / Pages build type `workflow`).

- Production URL: https://dev1lsconf.github.io/devos/
- `VITE_BASE` must be `/devos/` for GitHub Pages project pages when needed by the build config; verify the deployed base path matches the Pages URL.
- The workflow build should use: `pnpm install`, `pnpm build:web` (or the repo's web build script) and publish `web/.output/public` if Nitro output is used.

## Vercel / self-host static

Two `vercel.json` files, each complete for the Root Directory it sits in:

- repo root (Root Directory empty / `.`): install `bun install --cwd web`,
  build `bun run --cwd web build`, output `web/.output/public`;
- `web/vercel.json` (Root Directory `web`): install `bun install`, build
  `bun run build`, output `.output/public`.

The project's Root Directory must match the file whose commands run: with
Root Directory `web` the install runs inside `web`, so a `--cwd web` there
resolves to `web/web` and fails with `ENOENT`. Leave the Install, Build and
Output Directory fields on Auto so the matching `vercel.json` wins. Both
files set the COOP/COEP/CORP headers the page needs for cross-origin
isolation.

For Vercel/root-domain deploys, set `VITE_BASE=/` (do **not** use `/devos/`).

## COOP/COEP requirements

devOS relies on cross-origin isolation features for the full WebAssembly/Linux experience (SharedArrayBuffer/worker paths depending on config). Serve with:

```http
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```

Also ensure embedded/cross-origin resources send compatible CORP/CORS headers where required. See `web/vite.config.ts` and `vercel.json` for the configured headers.

## Environment/config overrides

Build-time (Vite) variables:

- `VITE_BASE` — base path (`/` for Vercel/root, `/devos/` for GitHub Pages project path).
- `VITE_DOCS_URL` — Docs window URL (default: `https://github.com/dev1lsconf/devos#readme`; set to your published docs site when available).
- `VITE_WISP_SERVERS` — comma-separated Wisp endpoints, e.g. `wss://wisp.example.com/`.
- `VITE_ROUTE_OVERRIDES` — JSON object mapping guest hostnames to fetch-route bases, merged over defaults. Example: `VITE_ROUTE_OVERRIDES='{"deb.debian.org":"https://mirror.example.com/deb"}'`
- `KW_WISP` — legacy/build-time Wisp list supported by `web/vite.config.ts` (`__KW_WISP__`).

Runtime URL params (still supported): `?wisp=...`, `?routes=0`, `?distro=...`, etc. See `web/src/config.ts`.

## Self-host checklist

1. Build web: `pnpm build:web` (or `bun run --cwd web build`).
2. Serve `web/.output/public` with COOP/COEP headers.
3. Confirm `VITE_BASE` matches the mounted path (`/` or subpath).
4. Validate `/`, service worker/preview routes, and static assets load without COEP/CORP errors.
5. For custom domains/mirrors/routes, set env overrides and verify guest network behavior before changing compatibility defaults.
