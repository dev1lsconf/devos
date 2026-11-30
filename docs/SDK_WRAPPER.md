# devOS SDK Wrapper Evaluation

## Context

devOS is built on the upstream `unkernel` engine. The web app currently imports from local SDK sources (`web/src/sdk.ts` -> `js/core`/platform modules), while the root package is published as `devos` with `unkernel`-compatible build artifacts (`dist/unkernel.wasm`, virgl assets, etc.).

## Goals

- Give devOS-first naming/docs for embedders.
- Preserve compatibility with upstream `unkernel` SDK contracts where practical.
- Avoid breaking the kernel/runtime ABI or asset paths required by the engine.

## Options

### A. devOS-first docs + compatibility aliases (recommended now)

- Keep publishing/building the current `devos` package.
- Document `devos` as the preferred package name and keep upstream `unkernel` references as compatibility/attribution.
- Add devOS-branded examples/docs and, if needed later, export aliases/subpaths that do not rename required assets.
- Keep `unkernel.wasm`, virtual module names, and host ABI stable.

**Pros:** low risk, no runtime breakage, easy rollback.  
**Cons:** some internal/technical names remain upstream.

### B. Dual-package wrapper (`@devos/sdk` or `devos` wrapping `unkernel`)

- Publish a thin wrapper package that re-exports API from `unkernel` and injects devOS defaults/docs.
- Pin upstream version and test compatibility on upgrades.

**Pros:** clean consumer-facing name; upstream updates isolated.  
**Cons:** release/version coordination; must be careful with asset resolution (`unkernel.wasm`, virgl, naga wasm) and bundlers.

### C. Full rename/fork of SDK surface

- Rename package/exports/assets to devOS-only names.

**Pros:** clean branding.  
**Cons:** high compatibility risk; breaks tooling, docs, cached assets, and external integrations. Not recommended without migration plan.

## Recommendation

Adopt **Option A now**, plan **Option B** when external SDK consumers need a stable devOS-branded package. Do **not** do Option C until there is an explicit migration/versioning plan and compatibility layer for existing `unkernel` asset names.

## Immediate checklist

- [x] Keep technical asset/ABI names compatible.
- [x] Document env/config overrides for devOS deployments.
- [ ] Add devOS-branded SDK docs/examples (can live in docs site/wiki).
- [ ] If publishing external SDK wrapper, verify asset URL resolution under Vite/Node/bundlers and worker contexts.
- [ ] Add CI smoke test that imports wrapper and boots bundled kernel/base shell.
