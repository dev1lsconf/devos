# devOS GitHub Project setup

This repo uses GitHub Projects for roadmap tracking. The `gh` token currently lacks `read:project` scope, so project creation is documented here for manual/authorized setup.

## Suggested project

- **Name**: devOS Roadmap
- **Visibility**: Public
- **Views**:
  - Board: Status (Backlog, Now, Next, Later, Done)
  - Table: Phase, Area, Priority, Target release
- **Fields**:
  - Status (single select): Backlog, Now, Next, Later, Done
  - Phase (single select): P1 Branding, P2 UX, P3 Deploy, P4 Guest, P5 Upstream
  - Area (single select): web, guest, kernel, docs, deploy, sdk
  - Priority (single select): P0-P3

## Initial items

1. Audit remaining user-facing unkernel strings (P1, web)
2. Add devOS screenshots/OG image (P1, docs/web)
3. GitHub Pages deployment validation (P3, deploy)
4. Onboarding flow (P2, web)
5. Boot presets (P2, web/config)
6. Env-based mirror/domain config (P3, web/config)
7. Guest welcome/branding layer rebuild docs (P4, guest)
8. Upstream sync/divergence log (P5, docs)

## CLI (after `gh auth refresh -s read:project,project`)

```sh
gh project create --owner dev1lsconf --title "devOS Roadmap"
```
