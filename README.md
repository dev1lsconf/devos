# devOS

**devOS** es un escritorio Linux browser-first: un entorno Linux real corriendo en WebAssembly, envuelto en una experiencia de escritorio hackeable con estética hacker/mono.

Proyecto de [dev1lsconf](https://github.com/dev1lsconf).  
Repositorio: **https://github.com/dev1lsconf/devos**

> devOS mantiene compatibilidad técnica con el engine upstream donde hace falta y da atribución clara a [unkernel](https://github.com/pithings/unkernel).

<p align="center">
  <a href="https://web-jade-two-n69m5omwaf.vercel.app/"><b>Live demo</b></a> ·
  <a href="https://github.com/dev1lsconf/devos"><b>GitHub: dev1lsconf/devos</b></a> ·
  <a href="docs/ROADMAP.md"><b>Roadmap</b></a> ·
  <a href="docs/devos-branding.md"><b>Branding boundary</b></a>
</p>

## Qué es devOS

- **Desktop-first UX** — onboarding, presets de boot, temas, ventanas/apps y un flujo que se siente como un OS personal.
- **Linux real en el navegador** — espacio de usuario Linux con `/data` persistente, red, display/audio y apps instalables.
- **UI hacker/mono** — barra superior estilo tiling/Hyprland, launcher, control center y tema oscuro por defecto.
- **Fork hackeable** — devOS evoluciona como producto propio manteniendo compatibilidad técnica donde hace falta.
- **Atribución clara** — el crédito al engine upstream sigue visible.

## Links

- **GitHub (repo):** https://github.com/dev1lsconf/devos
- **Live demo:** https://web-jade-two-n69m5omwaf.vercel.app/
- **Upstream engine:** https://github.com/pithings/unkernel

## Quick start

```sh
git clone https://github.com/dev1lsconf/devos.git
cd devos
pnpm install
pnpm dev:web
```

Checks útiles:

```sh
pnpm typecheck:web
pnpm build:web
```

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
