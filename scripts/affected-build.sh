#!/usr/bin/env sh
# Pre-push affected build: run only builds for changed areas (shared, web, or mobile).
# Reads refs from stdin (local_ref local_sha remote_ref remote_sha per line).

set -e

ROOT="$(git rev-parse --show-toplevel)"
cd "$ROOT"

# Empty tree for "new branch" diff
ZERO_SHA="4b825dc64242cb6b4744732e03ee9e541afcccc9"
CHANGED_LIST="$(mktemp)"
trap 'rm -f "$CHANGED_LIST"' EXIT

# Collect all changed file paths from pre-push stdin
while read -r local_ref local_sha remote_ref remote_sha; do
  if [ -z "$local_sha" ] || [ -z "$remote_sha" ]; then
    continue
  fi
  if [ "$remote_sha" = "0000000000000000000000000000000000000000" ]; then
    git diff --name-only "$ZERO_SHA" "$local_sha" >> "$CHANGED_LIST" 2>/dev/null || true
  else
    git diff --name-only "$remote_sha" "$local_sha" >> "$CHANGED_LIST" 2>/dev/null || true
  fi
done

# Classify: any path touching these prefixes?
SHARED_AFFECTED=0
WEB_AFFECTED=0
MOBILE_AFFECTED=0

while read -r path; do
  case "$path" in
    packages/shared/*) SHARED_AFFECTED=1 ;;
    apps/web/*)        WEB_AFFECTED=1 ;;
    apps/mobile/*)     MOBILE_AFFECTED=1 ;;
  esac
done < "$CHANGED_LIST" 2>/dev/null || true

# Shared only = shared affected and neither web nor mobile
SHARED_ONLY=0
if [ "$SHARED_AFFECTED" = 1 ] && [ "$WEB_AFFECTED" = 0 ] && [ "$MOBILE_AFFECTED" = 0 ]; then
  SHARED_ONLY=1
fi

# No relevant changes -> nothing to build
if [ "$SHARED_ONLY" = 0 ] && [ "$WEB_AFFECTED" = 0 ] && [ "$MOBILE_AFFECTED" = 0 ]; then
  exit 0
fi

# Run affected builds
if [ "$SHARED_ONLY" = 1 ]; then
  pnpm --filter @glen-raven/shared run build
fi

if [ "$WEB_AFFECTED" = 1 ]; then
  pnpm run build:web
fi

if [ "$MOBILE_AFFECTED" = 1 ]; then
  pnpm run build:mobile:android
fi
