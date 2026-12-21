#!/usr/bin/env bash
# Linux Codex Cloud setup only. No server or credential required.
set -euo pipefail
umask 077
here=$(cd -- "$(dirname -- "$0")" && pwd)
root="$HOME/.local/share/team-video/vieneu/v0.2.1"
model_rel=models/vieneu-tts-v3-turbo/gguf/vieneu-v3-turbo-q8_0.gguf
expected=a60569e5d7dd6f24cbb7bb2e7c472bb988ad19563a4e78f0cc67cc53fd189bb4
revision=61b85e3d937fbbacb387714180e8182823512523
g2p_rel=models/sea_g2p.bin
g2p_expected=4346e690d0711ebc5231e7a42c5c88aaf6e40377e894b4617c018fd81c6f4096
[[ $(uname -s) == Linux ]] || { echo 'VieNeu Team Video setup requires Linux.' >&2; exit 1; }
case "$(uname -m)" in
  x86_64) arch=x86_64; digest=d9b9beb7411c777fade6a7d118430bcfbc04e7017cf9651c75bf33c9c072d67a ;;
  arm64|aarch64) arch=arm64; digest=c5dd9e5af0dffe31f49b6c359bc58b05f8af8c502d76650681c90ecadfcee13a ;;
  *) echo 'Unsupported CPU architecture.' >&2; exit 1 ;;
esac
for cmd in curl sha256sum tar python3 flock; do command -v "$cmd" >/dev/null; done
mkdir -p -- "$(dirname "$root")"
exec 9>"$root.lock"
flock -w 180 9
if [[ -s "$root/.ready" && -x "$root/vieneu" ]] &&
   printf '%s  %s\n' "$expected" "$root/$model_rel" | sha256sum --check --status &&
   printf '%s  %s\n' "$g2p_expected" "$root/$g2p_rel" | sha256sum --check --status; then
  echo 'VieNeu v0.2.1 Turbo Q8 already prepared.'
  exit 0
fi
if [[ -e "$root" || -L "$root" ]]; then
  echo 'Existing invalid VieNeu installation; inspect it before reinstalling. No files changed.' >&2
  exit 1
fi
stage=$(mktemp -d "$(dirname "$root")/.install.XXXXXXXX")
trap 'rm -rf -- "$stage"' EXIT
curl_safe() { curl --fail --silent --show-error --location --proto '=https' --proto-redir '=https' --connect-timeout 20 --max-time 360 --retry 2 "$@"; }
curl_safe "https://github.com/vuisme/VieNeu-TTS-Rust/releases/download/v0.2.1/vieneu-linux-$arch.tar.gz" -o "$stage/release.tar.gz"
printf '%s  %s\n' "$digest" "$stage/release.tar.gz" | sha256sum --check
mkdir "$stage/runtime"
tar -xzf "$stage/release.tar.gz" --strip-components=1 -C "$stage/runtime"
chmod +x "$stage/runtime/vieneu"
mkdir -p "$(dirname "$stage/runtime/$model_rel")"
curl_safe "https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo/resolve/$revision/gguf/vieneu-v3-turbo-q8_0.gguf" -o "$stage/runtime/$model_rel"
printf '%s  %s\n' "$expected" "$stage/runtime/$model_rel" | sha256sum --check
echo "Fetching pinned sea-g2p v0.11.0 dictionary from GitHub Releases." >&2
curl_safe "https://github.com/pnnbao97/sea-g2p/releases/download/v0.11.0/sea_g2p.bin" -o "$stage/runtime/$g2p_rel"
printf '%s  %s\n' "$g2p_expected" "$stage/runtime/$g2p_rel" | sha256sum --check
(
  cd "$stage/runtime"
  # Get any remaining companion assets; GGUF and dictionary are already pinned.
  ./vieneu download --backend candle --model q8
  printf '%s  %s\n' "$expected" "$PWD/$model_rel" | sha256sum --check
  printf '%s  %s\n' "$g2p_expected" "$PWD/$g2p_rel" | sha256sum --check
  ./vieneu speak --backend candle --model q8 -v duc_tri -t 'Đây là bản đọc thử tiếng Việt.' -o "$stage/smoke.wav"
)
python3 "$here/check_wav.py" "$stage/smoke.wav"
printf 'v0.2.1\n%s\n%s\nsea-g2p:v0.11.0\n%s\n' "$revision" "$expected" "$g2p_expected" > "$stage/runtime/.ready"
mv -T -- "$stage/runtime" "$root"
echo 'VieNeu v0.2.1 Turbo Q8 prepared for Team Video.'
