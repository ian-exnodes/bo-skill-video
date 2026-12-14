#!/bin/bash
# Bấm đúp để cài lần đầu hoặc cập nhật bộ skill video (Claude Code / Claude Desktop tab Code và Codex).
if ! command -v node >/dev/null || [ "$(node -p 'process.versions.node.split(".")[0]')" -lt 22 ]; then
  echo "Chưa có Node 22 trở lên. Tải bản LTS ở https://nodejs.org , cài xong bấm đúp file này lần nữa."
  open "https://nodejs.org"; read -p "Nhấn Enter để đóng..."; exit 1
fi
node "$(dirname "$0")/cap-nhat.mjs"
read -p "Nhấn Enter để đóng..."
