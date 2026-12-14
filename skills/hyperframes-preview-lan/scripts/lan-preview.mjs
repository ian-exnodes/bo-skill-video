#!/usr/bin/env node
// Bật bản xem thử HyperFrames và in link cho mọi máy cùng mạng LAN.
// Dùng:  node lan-preview.mjs [thư mục project=.] [cổng=3002]
// Mặc định HyperFrames chỉ mở trên chính máy này; đặt HYPERFRAMES_PREVIEW_HOST=0.0.0.0
// để máy khác cùng mạng vào xem được.
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const dir = path.resolve(process.argv[2] || ".");
const port = Number(process.argv[3] || 3002);

const major = Number(process.versions.node.split(".")[0]);
if (major < 22) {
  console.error(`Cần Node 22 trở lên (máy đang dùng ${process.versions.node}). Cài Node 22 rồi chạy lại.`);
  process.exit(1);
}

const ips = Object.values(os.networkInterfaces())
  .flat()
  .filter((i) => i && i.family === "IPv4" && !i.internal)
  .map((i) => i.address);
if (ips.length === 0) console.warn("Máy chưa vào mạng LAN nào, chỉ xem được trên máy này.");

const hf = (args) =>
  spawnSync("npx", ["--yes", "hyperframes", ...args], {
    cwd: dir,
    stdio: "inherit",
    shell: process.platform === "win32",
    env: {
      ...process.env,
      HYPERFRAMES_PREVIEW_HOST: "0.0.0.0",
      HYPERFRAMES_PREVIEW_ALLOWED_HOSTS: ips.map((ip) => `${ip}:${port}`).join(","),
    },
  });

hf(["preview", "--stop"]); // tắt bản cũ để nạp lại IP mới
const started = hf(["preview", "--background", "--no-open", `--port=${port}`]);
if (started.status !== 0) {
  console.error("Không bật được bản xem thử. Kiểm tra đã cài HyperFrames và đúng thư mục project chưa.");
  process.exit(1);
}

console.log("\nBản xem thử đã sẵn sàng (chạy nền, đóng cửa sổ này cũng không sao):");
console.log(`  Trên máy này:     http://localhost:${port}`);
for (const ip of ips) console.log(`  Người cùng mạng:  http://${ip}:${port}`);
console.log(`Tắt bản xem thử: npx hyperframes preview --stop  (chạy trong ${dir})`);
