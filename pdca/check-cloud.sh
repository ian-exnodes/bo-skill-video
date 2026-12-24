#!/usr/bin/env bash
# Run in a prepared Linux Cloud workspace. Use local packages only.
set -euo pipefail
cd "$(dirname "$0")/.."
node pdca/doctor.mjs
node --test pdca/test.mjs
ffmpeg -version >/dev/null
ffprobe -version >/dev/null
gsap_file=${1:-node_modules/gsap/dist/gsap.min.js}
if [[ ! -s "$gsap_file" ]]; then
  echo "Cần đường dẫn đến gsap.min.js đã cài trong bước setup." >&2
  exit 1
fi
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT
mkdir "$tmp/scene"
cp "$gsap_file" "$tmp/scene/gsap.min.js"
cat > "$tmp/scene/index.html" <<'HTML'
<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=1920, height=1080">
<script src="gsap.min.js"></script>
<style>
*{margin:0;box-sizing:border-box}
html,body,#root{width:1920px;height:1080px;overflow:hidden}
#root{display:grid;place-items:center;background:#111827;color:white}
h1{font:600 72px sans-serif}
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="4" data-width="1920" data-height="1080">
<h1 id="title" class="clip" data-start="0" data-duration="4" data-track-index="0">Team Video</h1>
</div>
<script>
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({paused:true});
tl.fromTo("h1",{x:-140},{x:140,duration:4,ease:"none"},0);
window.__timelines["main"] = tl;
tl.seek(0);
</script>
</body>
</html>
HTML
if command -v hyperframes >/dev/null; then
  cli=(hyperframes)
else
  cli=(npx --offline --no-install hyperframes)
fi
"${cli[@]}" check "$tmp/scene" --strict --no-cache --json --budget=60s >"$tmp/report.json" || {
  cat "$tmp/report.json" >&2
  exit 1
}
node - "$tmp/report.json" <<'JS'
const report = JSON.parse(require('node:fs').readFileSync(process.argv[2], 'utf8'))
if (!report.ok || report.browserSkipped !== false || !report.runtime?.ok) {
  console.error(report)
  process.exit(1)
}
console.log('Đạt kiểm tra HyperFrames trên cảnh chữ 4 giây không tiếng. Chưa kiểm thẻ HTTPS, Drive, âm thanh hay phân việc.')
JS
