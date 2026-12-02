#!/usr/bin/env bash
set -euo pipefail

usage="usage: render.sh <art folder> still|film [film...]"
art="${1:?$usage}"
phase="${2:-still}"
shift $(($# < 2 ? $# : 2))

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo="$(cd "$here/../.." && pwd)"
steps="$repo/sites/subcort/public/images/steps"
max_still=$((80 * 1024))
max_film=$((400 * 1024))
record="$here/ship"

declare -A step=([stepMeasure]=01 [stepBuild]=02 [stepEvent]=03 [stepStrike]=04)
declare -A last=([stepMeasure]=119 [stepBuild]=119 [stepEvent]=119 [stepStrike]=119)

[ -f "$art/tools/still.mjs" ] || { echo "render.sh: $art is not an anidoodle scaffold (no tools/still.mjs)" >&2; exit 2; }
films=("$@")
[ ${#films[@]} -gt 0 ] || films=("${!step[@]}")

cp "$here"/scenes/canvas-core/*.ts "$art/src/canvas-core/"
cp "$here"/scenes/hosts/*.ts "$art/src/hosts/"
cp "$here/marquee.json" "$art/src/canvas-core/marquee.json"

cd "$art"
mkdir -p out "$steps"

case "$phase" in
  still)
    for film in "${films[@]}"; do
      n="${step[$film]:?render.sh: unknown film $film}"
      png="out/$film-still.png"
      node tools/still.mjs "$film" --frame "${last[$film]}" --out "$png" | tee "out/$film-still.log"
      if grep -q "NOT REPRODUCIBLE" "out/$film-still.log"; then echo "render.sh: $film's still is not reproducible" >&2; exit 1; fi
      webp="$steps/step-$n.webp"
      ffmpeg -y -loglevel error -i "$png" -c:v libwebp -lossless 1 -compression_level 6 "$webp"
      size=$(stat -c %s "$webp")
      if [ "$size" -gt "$max_still" ]; then
        ffmpeg -y -loglevel error -i "$png" -c:v libwebp -quality 90 -compression_level 6 "$webp"
        size=$(stat -c %s "$webp")
        echo "render.sh: step-$n.webp lossless was over 80 KB; lossy q90 instead"
      fi
      echo "step-$n.webp: $size bytes"
      [ "$size" -le "$max_still" ] || { echo "render.sh: step-$n.webp is over 80 KB" >&2; exit 1; }
    done
    ;;
  film)
    mkdir -p "$record"
    failed=0
    for film in "${films[@]}"; do
      n="${step[$film]:?render.sh: unknown film $film}"
      mp4="out/$film.mp4"
      node tools/render.mjs "$film" --poster-frame "${last[$film]}" --workers 2 --out "$mp4" | tee "out/$film-render.log"
      size=$(stat -c %s "$mp4")
      echo "$film.mp4: $size bytes"
      [ "$size" -le "$max_film" ] || { echo "render.sh: $film.mp4 is over 400 KB" >&2; exit 1; }
      cp "$mp4" "$steps/step-$n.mp4"
      if node tools/gate.mjs "$film" --mp4 "$mp4" > "out/$film-gate.log" 2>&1; then echo "$film gate: PASS"; else echo "$film gate: FAIL"; failed=1; fi
      tail -n 25 "out/$film-gate.log"
      if node tools/ship.mjs "$film" --file "$mp4" > "out/$film-ship.log" 2>&1; then echo "$film ship: PASS"; else echo "$film ship: not PASS (a record, not the bar)"; fi
      sed "s#$PWD/##g" "out/$film-ship.log" > "$record/$film.txt"
    done
    [ "$failed" -eq 0 ] || { echo "render.sh: a film failed gate.mjs" >&2; exit 1; }
    ;;
  *)
    echo "$usage" >&2
    exit 2
    ;;
esac
