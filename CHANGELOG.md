# Changelog

## 2026-12-28

### Changed
- Switched the canonical live demo from GitHub Pages to Vercel: https://web-jade-two-n69m5omwaf.vercel.app/.
- Updated README, web metadata (`og:url`), llms.txt, deployment docs, wiki, and project/roadmap docs to point to the Vercel live demo.
- Marked Vercel as the primary deploy target (`VITE_BASE=/`, COOP/COEP configured in `vercel.json`).

### Removed
- Removed the GitHub Pages deployment workflow (`.github/workflows/pages.yml`).

### Notes
- The `github.io` GitHub Pages origin was blocked by the kernel/distro mirror (403). The Vercel deployment is an allowed origin and serves the required COOP/COEP headers.
- For a fully self-contained Vercel build (no mirror dependency), stage `vendor/build/bundle/unkernel.wasm` and the selected distro image before build and run with `KW_LOCAL=1`.
