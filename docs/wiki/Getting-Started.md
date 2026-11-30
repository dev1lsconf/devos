# Getting Started

## Prerequisites

- Linux/macOS dev environment with repo prerequisites (`./setup.sh`)
- Bun or Node/pnpm for web work (this fork includes bun lock for web)

## Run the web UI

```sh
./setup.sh
cd web
bun install
bun run dev
```

For GitHub Pages builds, the base path is `/devos/` (set by workflow via `VITE_BASE=/devos/`).

## Build

```sh
cd web
bun run typecheck
bun run build
```

## Engine/kernel work

For kernel, guest, and low-level engine changes, follow upstream-oriented docs in:

- `AGENTS.md`
- `kernel/README.md`
- `guest/README.md`
- `.agents/*.md`
