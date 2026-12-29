# devOS Roadmap

This roadmap tracks the devOS fork direction. devOS is based on [unkernel](https://github.com/pithings/unkernel); engine/kernel compatibility remains a priority.

## Status legend

- **Now**: active work
- **Next**: planned after current phase
- **Later**: exploratory / needs design

## Now — Phase 1: Branding & identity

- [x] Set devOS web identity (title, manifest, boot/about, launcher copy)
- [x] Define branding boundary: visible devOS vs technical unkernel/kw compatibility
- [x] Update user-facing reset/llms/docs links with upstream attribution
- [x] Set Vercel as canonical live demo URL
- [ ] Audit remaining user-facing `unkernel` strings in web UI/apps
- [ ] Add devOS README screenshots/demo GIF
- [ ] Create devOS social preview / OG image aligned with branding

## Next — Phase 2: devOS product UX

- [ ] First-run onboarding (what devOS is, where /data persists, export/reset, shortcuts)
- [ ] Boot presets: Dev / Media / Safe / Minimal
- [ ] About/System panel: devOS version, upstream engine version, build info, attribution
- [ ] Curated app catalog labels for devOS use cases
- [ ] Improve mobile/keyboard shortcuts discoverability

## Next — Phase 3: Deployability & config

- [x] Vercel deployment for web demo/docs (COOP/COEP via vercel.json)
- [ ] Environment-based config for mirrors/routes/domain/analytics opt-in
- [ ] Document self-hosting with COOP/COEP headers
- [ ] Review and track Docker web image build

## Later — Phase 4: Guest/devOS layer

- [ ] Optional devOS guest branding layer (os-release overlay, motd, welcome)
- [ ] devOS profile images/packages (dev tools, media, minimal)
- [ ] Data disk migration strategy if storage keys are rebranded

## Later — Phase 5: Upstream sync & SDK strategy

- [ ] Document upstream sync process and divergence log
- [ ] Evaluate devOS SDK wrapper over unkernel package
- [ ] Keep ABI/kernel contracts aligned with upstream unless explicitly forked

## How to contribute

- Open an issue with label `roadmap` for proposal/discussion.
- Keep branding changes compatible with technical contracts documented in [docs/devos-branding.md](devos-branding.md).
