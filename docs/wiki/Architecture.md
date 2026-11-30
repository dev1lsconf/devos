# Architecture

## High level

- **Engine (upstream unkernel)**: Linux kernel compiled to WebAssembly + kwemu AArch64 user-space emulation/JIT.
- **devOS web**: React/Vite/Nitro UI, desktop shell, launcher/apps, settings, diagnostics.
- **Guest images**: base initramfs + distro images (Alpine/Debian), persistent `/data` disk.

## Key devOS web areas

- `web/src/` - UI/runtime/config/boot
- `web/public/` - static assets, manifest, service worker helpers
- `web/vite.config.ts` - build, virtual kernel module, headers/rules
- `docs/` - fork docs, branding boundary, roadmap

## Compatibility rule

Changes that affect kernel/ABI/build contracts must follow `.agents/` guidance and keep upstream compatibility unless a deliberate migration is planned.
