#!/bin/bash
# Rebuild every film: music -> mix -> render -> copy next to this folder's parent.
# usage: bash make.sh            (needs node, ffmpeg, python3 with numpy)
set -e
cd "$(dirname "$0")"
T=../../.claude/skills/boris-3d/tools
build() {   # folder seconds key seed output-name
  mkdir -p "$1/audio"
  python3 music.py "$1/audio/music.wav" "$2" "$3" "$4"
  node $T/mix.mjs "$1" --music audio/music.wav --cues cues.json --dur "$2" --music-gain -8
  node $T/render.mjs "$1" --audio out/mix.m4a
  cp "$1/out/final.mp4" "../$5.mp4"
}
build hello       31    0 1 kalzang-hello-16x9
build case-ai     26.1  5 2 case-study-ai-v1-9x16
build case-board  26.1 -3 3 case-study-board-tradeoff-9x16
build translation 27.4  2 4 translation-station-9x16
