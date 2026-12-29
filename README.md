# devOS

**devOS** is a browser-first Linux desktop: a real Linux environment running in WebAssembly, wrapped in a hackable, product-focused desktop experience.

Built and maintained by [dev1lsconf](https://github.com/dev1lsconf). devOS keeps upstream engine compatibility where required and gives clear attribution to [unkernel](https://github.com/pithings/unkernel).

<p align="center">
  <a href="https://web-jade-two-n69m5omwaf.vercel.app/"><b>Live devOS</b></a> ·
  <a href="https://github.com/dev1lsconf/devos"><b>Repository</b></a> ·
  <a href="docs/ROADMAP.md"><b>Roadmap</b></a> ·
  <a href="docs/devos-branding.md"><b>Branding boundary</b></a>
</p>

## What devOS focuses on

- **Desktop-first UX** — onboarding, boot presets, themes, windowed apps, and a workflow that feels like a personal OS.
- **Real Linux in the browser** — run Linux user space with persistent `/data`, networking, display/sound options, and app installs.
- **Hackable fork** — devOS evolves as its own product while preserving required runtime/build compatibility.
- **Clear attribution** — upstream engine credit stays visible; technical compatibility identifiers remain where needed.

## Quick start

```sh
pnpm install
pnpm dev:web
```

Useful checks:

```sh
pnpm typecheck:web
pnpm build:web
```

Live demo: **https://web-jade-two-n69m5omwaf.vercel.app/**

## Screenshots

| Desktop | First-run onboarding | Machine settings |
| --- | --- | --- |
| ![devOS desktop](docs/screenshots/desktop.png) | ![devOS onboarding](docs/screenshots/onboarding.png) | ![devOS machine settings](docs/screenshots/settings-machine.png) |

## Project docs

- [`docs/ROADMAP.md`](docs/ROADMAP.md) — roadmap and priorities
- [`docs/project/PROJECT.md`](docs/project/PROJECT.md) — project board/backlog seed
- [`docs/project/ISSUES.md`](docs/project/ISSUES.md) — issue candidates
- [`docs/devos-branding.md`](docs/devos-branding.md) — devOS vs upstream compatibility boundary
- [`docs/wiki/`](docs/wiki/) — wiki-ready docs

## Upstream engine & compatibility

devOS runs on the unkernel engine for WebAssembly Linux execution. For low-level engine/SDK/kernel details, use upstream references:

- [pithings/unkernel](https://github.com/pithings/unkernel)
- [devOS live demo](https://web-jade-two-n69m5omwaf.vercel.app/)

Technical identifiers such as bundle names, build plumbing, runtime storage contracts, and mirror routes may remain upstream for compatibility. See [`docs/devos-branding.md`](docs/devos-branding.md).

## Development

This repo builds the devOS web app and kernel artifacts used by the experience.

```sh
./setup.sh              # check prerequisites, build toolchain/kernel/images as needed
pnpm install && pnpm dev:web
zig build test          # emulator tests
```

Useful paths:

- [`web/`](web/) — devOS web UI
- [`kernel/`](kernel/) — kernel/build patches and scripts
- [`guest/`](guest/) — base/initramfs and distro image tooling
- [`js/`](js/) — SDK/runtime integration
- [`.agents/`](.agents/) — contributor notes and invariants

## Credits & attribution

devOS is maintained by [dev1lsconf](https://github.com/dev1lsconf).

Upstream engine and major foundations deserve credit: [unkernel](https://github.com/pithings/unkernel) by [Pooya Parsa](https://github.com/pi0), Linux, [linux-wasm](https://github.com/joelseverin/linux-wasm), [Alpine Linux](https://alpinelinux.org/), [Debian](https://www.debian.org/), [virglrenderer](https://gitlab.freedesktop.org/virgl/virglrenderer), [Mesa](https://mesa3d.org/), [Emscripten](https://emscripten.org/), [wland](https://github.com/pithings/wland), [wterm](https://wterm.dev/), Zig/LLVM/Binaryen, and the web stack used by this repo. See [THIRD-PARTY.md](THIRD-PARTY.md).

## License

The project is GPL-2.0-or-later ([LICENSE](LICENSE)) unless a file says otherwise. JavaScript SDK/web/test files under `js/`, `web/`, and SDK tests are MIT ([LICENSE-MIT](LICENSE-MIT)) where marked. Kernel patches and generated third-party notices keep their upstream licenses; see [THIRD-PARTY.md](THIRD-PARTY.md) and `/licenses.md` in the web build.
