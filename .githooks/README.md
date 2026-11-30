# Git hooks

This repo uses versioned hooks via `core.hooksPath=.githooks`.

## Setup

```sh
git config core.hooksPath .githooks
```

## commit-msg

Removes agent signature/trailer lines from commit messages:
- `Generated with Command Code`
- `Co-authored-by: Command Code <noreply@commandcode.ai>`
- `Co-authored-by: CommandCodeBot <noreply@commandcode.ai>`
