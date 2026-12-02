#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

P='#1d2e37,#516069,#5b6c76,#a7b3ba,#b5bdb5,#dde1dd,#eceff1,#eeeeec,#fafaf8'
S="isometric 2:1 view, flat planes, three flat tones per garment, lightest on top, no outline; a tonal figure like an architect's scale figure, no skin or clothing colours"

sprite-gen pixel-draw --out-dir pixel-draw/measurer --size 32 --palette "$P" --style "$S" --candidates 2 \
  --frames a,b,c,d --motion "crouched at a corner stake, pulls a measuring tape out along the ground, then lets it back" \
  --subject "One tent crew member measuring a yard with a tape, isometric view, facing down-left."
sprite-gen pixel-draw --out-dir pixel-draw/carriers --size 48 --palette "$P" --style "$S" --candidates 2 --frames a,b,c,d --walk-cycle \
  --subject "Two tent crew members walking one behind the other, one long aluminium frame beam on their shoulders, isometric view, walking down-left."
sprite-gen pixel-draw --out-dir pixel-draw/folder --size 32 --palette "$P" --style "$S" --candidates 2 \
  --frames a,b,c,d --motion "kneeling, folds a white membrane panel over on itself in two moves, then smooths it" \
  --subject "One tent crew member folding a white tent membrane panel on the ground, isometric view, facing down-right."

for f in measurer carriers folder; do
  sed -i "s#\"out_dir\": \".*pixel-draw/$f\"#\"out_dir\": \"pixel-draw/$f\"#" "pixel-draw/$f/report.json"
done
