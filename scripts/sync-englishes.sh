#!/usr/bin/env bash
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"

source="packages/scratch-blocks/msg/json/en.json"
english="packages/scratch-l10n/editor/blocks/en.json"
meme="packages/scratch-l10n/editor/blocks/en-248.json"

# Synchronize the English translations.
cp "$source" "$english"

# Add missing messages while preserving existing meme translations.
temp=$(mktemp)
trap 'rm -f "$temp"' EXIT

jq -s '.[0] + .[1]' "$source" "$meme" > "$temp"
mv "$temp" "$meme"

echo "Block translations synchronized!"