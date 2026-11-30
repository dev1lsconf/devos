# Contributing

## Principles

- Keep devOS branding clear, but preserve upstream technical compatibility.
- Follow `AGENTS.md` for area-specific rules.
- Prefer small, reviewable commits with area prefixes.

## Before changing branding

Read [Branding and Compatibility](Branding-and-Compatibility.md). Do not rename technical contracts (`unkernel.wasm`, `virtual:unkernel-kernel`, `kw.*`, ABI/import namespaces) without a migration plan.

## Web checks

```sh
cd web
bun run typecheck
bun run build
```

## Pull requests

- Describe user-visible impact.
- Include screenshots for UI changes.
- Note any upstream attribution/compatibility considerations.
