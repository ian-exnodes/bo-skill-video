#!/usr/bin/env bash
# Run from a trusted checkout during Cloud Environment setup.
set -euo pipefail
cd "$(dirname "$0")/.."
case "${1:-}" in
  ""|--check) ;;
  *) echo "Usage: bash cross-workspace/install-cloud.sh [--check]" >&2; exit 2 ;;
esac

node -e 'if (parseInt(process.versions.node, 10) < 22) process.exit(1)' || {
  echo 'Cần Node.js từ 22.' >&2
  exit 1
}

hf=0.10.68
gs=3.15.0
verify() {
  [[ -x node_modules/.bin/hyperframes && -s node_modules/gsap/dist/gsap.min.js ]] || return 1
  node - "$hf" "$gs" <<'JS' || return 1
const assert = require('node:assert/strict')
const [hf, gs] = process.argv.slice(2)
assert.equal(require('./node_modules/hyperframes/package.json').version, hf)
assert.equal(require('./node_modules/gsap/package.json').version, gs)
const { gsap } = require('./node_modules/gsap/dist/gsap.min.js')
assert.equal(gsap.version, gs)
const point = { x: 0 }
gsap.to(point, { x: 1, duration: 1, paused: true }).progress(1)
assert.equal(point.x, 1)
JS
  local output
  output="$(node_modules/.bin/hyperframes --version)" || return 1
  [[ "$output" == "$hf" ]] || return 1
}

if [[ "${1:-}" != --check ]] && ! verify >/dev/null 2>&1; then
  echo "Cài bộ công cụ cục bộ HyperFrames $hf và GSAP $gs."
  npm install --prefix "$PWD" --no-save --package-lock=false --no-audit --no-fund \
    --fetch-retries=1 "hyperframes@$hf" "gsap@$gs" || {
    echo 'FAIL • npm không cài được bộ công cụ. Dừng trước khi Publish.' >&2
    exit 1
  }
  # npm may keep the old bin link without marking its reinstalled target executable.
  cli=node_modules/hyperframes/bin/hyperframes.mjs
  if [[ -f "$cli" && ! -L "$cli" && ! -x "$cli" && "$cli" -ef node_modules/.bin/hyperframes ]]; then
    chmod u+x "$cli"
  fi
fi
if ! verify; then
  echo 'FAIL • Thiếu hoặc lỗi HyperFrames/GSAP. Chạy lại bước cài. Chưa Publish.' >&2
  exit 1
fi
echo "PASS • HyperFrames $hf và GSAP $gs. Chưa kiểm trình duyệt."
if [[ "${1:-}" != --check ]]; then
  export PATH="$PWD/node_modules/.bin:$PATH"
  node_modules/.bin/hyperframes browser ensure || {
    echo 'FAIL • Chưa chuẩn bị được Chrome. Kiểm tra quyền tải rồi chạy lại.' >&2
    exit 1
  }
  bash pdca/check-cloud.sh || {
    echo 'FAIL • Kiểm tra cảnh mẫu thất bại. Dừng trước khi Publish.' >&2
    exit 1
  }
  echo 'PASS • Bộ công cụ và cảnh mẫu đều đạt. Xem lại quyền trước khi Publish.'
fi
