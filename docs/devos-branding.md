# devOS branding and compatibility boundary

This fork's user-facing identity is **devOS**. The runtime/engine is based on **unkernel** and keeps upstream technical contracts where renaming would break compatibility.

## Rename (user-facing)

- Product name, UI copy, desktop labels, boot/about text
- Web metadata: title, description, OG/Twitter, manifest, llms/reset pages
- devOS repository/docs links and fork attribution
- Guest welcome/motd messaging where it is presentation-only

## Keep for compatibility (technical/internal)

- Kernel/build artifacts and contracts: `unkernel.wasm`, ABI, host import namespace `unkernel.*`, `kwemu` contracts
- Build/config plumbing: `virtual:unkernel-kernel`, `kernel/build.sh`, vendor/build paths
- SDK/package compatibility unless a deliberate migration is planned: npm package `unkernel`, import paths
- Runtime storage keys/prefixes already in users' browsers: `kw.*`, `kwdisk:*`, `KW` globals
- Upstream infrastructure endpoints that are required for current functionality (mirrors/routes), until devOS provides replacements

## Attribution

devOS is a fork/personalization layer on top of unkernel. Keep clear attribution in README, docs, licenses, and generated third-party notices.
