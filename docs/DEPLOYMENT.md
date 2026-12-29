# devOS Web Deployment

## Vercel (live demo)

devOS uses Vercel as the canonical live demo.

- Production URL: https://web-jade-two-n69m5omwaf.vercel.app/
- Set `VITE_BASE=/` for Vercel/root-domain deploys.
- Vercel must serve the web app with COOP/COEP headers (already configured in `vercel.json`).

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

### Fully self-contained Vercel build (no mirror dependency)

The default release build fetches kernel/distro assets from the mirror. For a
self-contained deploy from the same origin:

1. Download/stage `vendor/build/bundle/unkernel.wasm` and
   `vendor/build/distro/alpine.erofs` (or the distros you ship) before build.
2. Build with `KW_LOCAL=1` so local mode emits same-origin assets.
3. Set the default distro to one that is actually present (Alpine-only works if
   Alpine is the default).

On CI/Vercel, local mode is disabled unless `KW_LOCAL=1` is set.

## COOP/COEP requirements

devOS relies on cross-origin isolation features for the full WebAssembly/Linux
experience (SharedArrayBuffer/worker paths depending on config). Serve with:

```http
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```

Also ensure embedded/cross-origin resources send compatible CORP/CORS headers
where required. See `web/vite.config.ts` and `vercel.json` for the configured
headers.

## Environment/config overrides

Build-time (Vite) variables:

- `VITE_BASE` — base path (`/` for Vercel/root deploys).
- `VITE_DOCS_URL` — Docs window URL (default:
  `https://github.com/dev1lsconf/devos#readme`; set to your published docs site
  when available).
- `VITE_WISP_SERVERS` — comma-separated Wisp endpoints, e.g.
  `wss://wisp.example.com/`.
- `VITE_ROUTE_OVERRIDES` — JSON object mapping guest hostnames to fetch-route
  bases, merged over defaults. Example:
  `VITE_ROUTE_OVERRIDES='{"deb.debian.org":"https://mirror.example.com/deb"}'`
- `KW_WISP` — legacy/build-time Wisp list supported by `web/vite.config.ts`
  (`__KW_WISP__`).

Runtime URL params (still supported): `?wisp=...`, `?routes=0`, `?distro=...`,
etc. See `web/src/config.ts`.

## Self-host checklist

1. Build web: `pnpm build:web` (or `bun run --cwd web build`).
2. Serve `web/.output/public` with COOP/COEP headers.
3. Confirm `VITE_BASE` matches the mounted path (`/` for root domains).
4. Validate `/`, service worker/preview routes, and static assets load without
   COEP/CORP errors.
5. For custom domains/mirrors/routes, set env overrides and verify guest network
   behavior before changing compatibility defaults.
