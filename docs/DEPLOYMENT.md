# devOS Web Deployment

## GitHub Pages

devOS is deployed to GitHub Pages via workflow (`.github/workflows/` / Pages build type `workflow`).

- Production URL: https://dev1lsconf.github.io/devos/
- `VITE_BASE` must be `/devos/` for GitHub Pages project pages when needed by the build config; verify the deployed base path matches the Pages URL.
- The workflow build should use: `pnpm install`, `pnpm build:web` (or the repo's web build script) and publish `web/.output/public` if Nitro output is used.

## Vercel / self-host static

The repo includes `vercel.json`:

- Install: `bun install --cwd web`
- Build: `bun run --cwd web build`
- Output: `web/.output/public`

For Vercel/root-domain deploys, set `VITE_BASE=/` (do **not** use `/devos/`).

## COOP/COEP requirements

devOS relies on cross-origin isolation features for the full WebAssembly/Linux experience (SharedArrayBuffer/worker paths depending on config). Serve with:

```http
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```

Also ensure embedded/cross-origin resources send compatible CORP/CORS headers where required. See `web/vite.config.ts` and `vercel.json` for the configured headers.

## Self-host checklist

1. Build web: `pnpm build:web` (or `bun run --cwd web build`).
2. Serve `web/.output/public` with COOP/COEP headers.
3. Confirm `VITE_BASE` matches the mounted path (`/` or subpath).
4. Validate `/`, service worker/preview routes, and static assets load without COEP/CORP errors.
5. For custom domains/mirrors/routes, review `web/src/config.ts` and env/build-time settings before changing compatibility endpoints.
