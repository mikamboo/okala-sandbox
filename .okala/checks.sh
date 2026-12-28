#!/usr/bin/env bash
# okala runs this before every review and every merge, on a fresh checkout, as a
# user without secrets and with an empty home. Exit 0 means the change is sound.
set -euo pipefail
export COREPACK_ENABLE_DOWNLOAD_PROMPT=0

# pnpm may only be reachable through corepack for the user that runs this.
pnpm() { if type -P pnpm >/dev/null; then command pnpm "$@"; else corepack pnpm "$@"; fi; }
pnpm install --frozen-lockfile
pnpm run typecheck
pnpm run test
# scenario 5: this line must never reach main
