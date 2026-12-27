#!/usr/bin/env bash
# Install semua skill repo ini ke folder skill agent.
# Pemakaian: ./install.sh [folder-tujuan]
#            SKILL_DEST=/path/tujuan ./install.sh
# Default tujuan: ~/workspace/custom-skills
# Idempotent, tidak menghapus apa pun di tujuan.
set -euo pipefail

SRC_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/skill"
DEST="${1:-${SKILL_DEST:-$HOME/workspace/custom-skills}}"

mkdir -p "$DEST"

count=0
for skill in "$SRC_DIR"/*/; do
  name="$(basename "$skill")"
  mkdir -p "$DEST/$name"
  cp -R "$skill." "$DEST/$name/"
  echo "installed: $name -> $DEST/$name"
  count=$((count + 1))
done

echo "Selesai: $count skill terinstall ke $DEST"
