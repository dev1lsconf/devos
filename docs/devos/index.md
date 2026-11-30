# devOS Documentation

devOS is a browser-first Linux desktop: a real Linux environment compiled to WebAssembly, with a hackable desktop UX.

## Start here

- [Project README](../../README.md)
- [Deployment guide](../DEPLOYMENT.md)
- [Branding boundary](../devos-branding.md)
- [Roadmap](../ROADMAP.md)

## What devOS provides

- **Desktop UX**: onboarding, boot presets, themes, windowed apps, Control Center, command palette.
- **Real Linux**: aarch64 user space running on the unkernel/kwemu engine in WebAssembly.
- **Persistent data**: `/data` in browser storage (OPFS/IndexedDB depending on mode).
- **Hackable fork**: devOS-specific UX and product behavior, with upstream engine attribution.

## Runtime/compatibility notes

devOS uses upstream unkernel engine compatibility where required (kernel bundle names, build plumbing, runtime contracts, and mirror routes). See [Branding boundary](../devos-branding.md).

## Upstream engine reference

For low-level engine/SDK/kernel internals, see the upstream docs: https://docs.unkernel.dev/
