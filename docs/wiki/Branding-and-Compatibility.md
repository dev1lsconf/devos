# Branding and Compatibility

devOS renames the **product experience**. It does not blindly rename technical contracts.

## devOS-visible

- Product name: devOS
- Web UI labels, boot/about copy, metadata
- Fork docs, roadmap, project/repo identity
- DevOS live demo: https://web-jade-two-n69m5omwaf.vercel.app/

## Keep for compatibility

- `unkernel.wasm`, kernel ABI/contracts, host import namespaces
- `virtual:unkernel-kernel` build wiring and kernel bundle flow
- `kw.*` storage keys and `KW` runtime globals (migration needs dual-read/write strategy)
- Upstream mirrors/routes where required for functionality

## Attribution

Always keep clear attribution: **devOS is powered by unkernel**.

Source of truth: [docs/devos-branding.md](../devos-branding.md) in the repo.
