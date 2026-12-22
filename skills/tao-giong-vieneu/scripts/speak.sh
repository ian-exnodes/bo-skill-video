#!/usr/bin/env bash
set -euo pipefail
umask 077
here=$(cd -- "$(dirname -- "$0")" && pwd)
root="$HOME/.local/share/team-video/vieneu/v0.2.1"
model="$root/models/vieneu-tts-v3-turbo/gguf/vieneu-v3-turbo-q8_0.gguf"
[[ $# == 3 ]] || { echo 'Usage: bash speak.sh PRESET UTF8_TEXT_FILE OUTPUT_WAV' >&2; exit 2; }
voice=$1
[[ "$voice" =~ ^[a-z0-9_]+$ ]] || { echo 'Use a VieNeu preset ID.' >&2; exit 2; }
[[ -s "$2" && -f "$2" && "$3" == *.wav ]] || { echo 'Expected a nonempty text file and a .wav output.' >&2; exit 2; }
[[ -x "$root/vieneu" && -s "$root/.ready" && -s "$model" ]] ||
  { echo 'VieNeu was not prepared in this Cloud task. Do not download during generation.' >&2; exit 1; }
out_parent=$(cd -- "$(dirname -- "$3")" && pwd -P)
out="$out_parent/$(basename -- "$3")"
[[ ! -e "$out" && ! -L "$out" ]] || { echo 'WAV already exists; choose a new path.' >&2; exit 2; }
speech=$(cat -- "$2")
[[ "$speech" =~ [^[:space:]] ]] || { echo 'Input text is blank.' >&2; exit 2; }
stage=$(mktemp -d "$out_parent/.vieneu-render.XXXXXXXX")
trap 'rm -rf -- "$stage"' EXIT
(
  cd "$root"
  ./vieneu speak --backend candle --model q8 -v "$voice" -t "$speech" -o "$stage/draft.wav"
)
python3 "$here/check_wav.py" "$stage/draft.wav"
# Atomic, no-clobber publication even if another task created the name meanwhile.
ln -T -- "$stage/draft.wav" "$out"
printf 'WAV: %s\n' "$out"
