#!/usr/bin/env bash
# Updates the read-only context repo to the latest branches (not the deployed SHAs).
set -euo pipefail
repo="${CONTEXT_REPO:-$(cd "$(dirname "$0")/../.." && pwd)/analytic-context-repo}"
git -C "$repo" pull --ff-only
git -C "$repo" submodule sync --recursive
git -C "$repo" submodule update --init --recursive --remote
git -C "$repo" submodule status --recursive
