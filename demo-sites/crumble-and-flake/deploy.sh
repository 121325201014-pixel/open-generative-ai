#!/usr/bin/env bash
#
# Deploys the Crumble & Flake demo site to Netlify.
#
# Usage:
#   ./deploy.sh              deploy a production build (goes live at your Netlify URL)
#   ./deploy.sh --preview    deploy a draft preview build instead (safe to try first)
#
# What it does:
#   1. Uses the Netlify CLI (installs nothing permanent — runs it via `npx` if
#      you don't have it globally installed).
#   2. On the very first run it will open your browser to log into Netlify,
#      then ask whether to link this folder to an existing Netlify site or
#      create a new one. That choice is remembered in ./.netlify/state.json
#      (already gitignored) so every run after that is non-interactive.
#   3. Uploads demo-sites/crumble-and-flake as-is — it's a static site with
#      no build step, so nothing is compiled first.
#
# CI / non-interactive use: set these two environment variables instead of
# logging in interactively —
#   NETLIFY_AUTH_TOKEN   personal access token: https://app.netlify.com/user/applications
#   NETLIFY_SITE_ID      target site's API ID: Site settings -> General -> Site details

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

MODE="production"
if [[ "${1:-}" == "--preview" ]]; then
  MODE="preview"
elif [[ "${1:-}" != "" ]]; then
  echo "Unknown option: ${1}" >&2
  echo "Usage: $0 [--preview]" >&2
  exit 1
fi

if command -v netlify >/dev/null 2>&1; then
  NETLIFY_CMD=(netlify)
else
  echo "Netlify CLI not found globally — running it via 'npx netlify-cli' instead."
  echo "(Install it globally with 'npm install -g netlify-cli' to skip this download next time.)"
  NETLIFY_CMD=(npx --yes netlify-cli)
fi

echo "==> Deploying demo-sites/crumble-and-flake to Netlify (${MODE})"

if [[ "$MODE" == "production" ]]; then
  "${NETLIFY_CMD[@]}" deploy --dir . --prod
else
  "${NETLIFY_CMD[@]}" deploy --dir .
fi
