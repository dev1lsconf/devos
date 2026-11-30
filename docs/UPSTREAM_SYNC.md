# Upstream Sync & Divergence Policy

devOS is a standalone product fork built on the upstream [unkernel](https://github.com/pithings/unkernel) engine. This document defines how we track upstream and manage divergence.

## Principles

- **devOS-first product identity**: UI/UX, branding, docs, onboarding, and product roadmap belong to devOS.
- **Compatibility by default**: keep kernel/ABI/runtime/build contracts compatible unless there is an explicit, documented reason to diverge.
- **Attribution always**: preserve upstream credits, licenses, and third-party notices.

## What to sync

Track upstream for:

- Kernel/runtime fixes and security-relevant patches
- SDK/runtime compatibility changes
- Build/toolchain updates that affect reproducibility or correctness
- Bug fixes in shared components used by devOS

Evaluate case-by-case:

- Web UI changes (adopt only when aligned with devOS UX)
- Default app/catalog behavior
- Branding/text/assets

## Divergence log

Record intentional divergences in PR/commit messages and summarize here when durable:

| Area | devOS behavior | Upstream behavior | Reason | Compatibility risk | Review date |
| --- | --- | --- | --- | --- | --- |
| Web branding | devOS identity, onboarding, presets, hacker theme | unkernel branding | Product direction | Low (UI only) | 2026-11-30 |
| Docs | devOS-first README/docs/wiki | Upstream technical README | Product clarity | Low | 2026-11-30 |
| Deploy/docs | GitHub Pages/Vercel/devOS deployment docs | Upstream deploy model | devOS operations | Low | 2026-11-30 |

## Sync workflow

1. `git fetch upstream` (if upstream remote configured) or inspect upstream release/changelog.
2. Identify changes by area: kernel, sdk, web, guest, docs, tooling.
3. Classify: **adopt**, **adapt**, **reject** (with reason).
4. For adopted patches, keep commit intent clear and run relevant quick checks (see `.agents/testing.md`).
5. Update this file when divergence is intentional or long-lived.
6. Keep `docs/devos-branding.md` aligned with any user-visible identity change.

## Compatibility guardrails

- Do not rename technical contracts required by runtime/build unless doing a planned migration with tests/docs.
- Keep attribution in README/About/licenses/THIRD-PARTY.
- Prefer env/config switches for deployment-specific behavior (VITE_BASE, Wisp/routes overrides) over hard forks.
