#!/usr/bin/env node
// Cài lần đầu hoặc cập nhật bộ skill video từ GitHub, rồi chép vào Claude (Claude Code / tab Code
// của Claude Desktop) và Codex. Chạy được trên Mac và Windows, chỉ cần Node 22.
//   node cap-nhat.mjs            cài hoặc cập nhật, in đầy đủ
//   node cap-nhat.mjs --quiet    chỉ in khi có bản mới (trợ lý AI chạy đầu mỗi việc video)
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const REPO = process.env.BO_SKILL_REPO || 'ian-exnodes/bo-skill-video';
const BRANCH = 'main';
const GIT_URL = process.env.BO_SKILL_GIT_URL || `https://github.com/${REPO}.git`;
const HOME = os.homedir();
const SRC = path.join(HOME, '.bo-skill-video');
const TARGETS = ['.claude/skills', '.codex/skills', '.agents/skills'].map((p) => path.join(HOME, p));
const quiet = process.argv.includes('--quiet');
const win = process.platform === 'win32';
const log = (...a) => { if (!quiet) console.log(...a); };

if (Number(process.versions.node.split('.')[0]) < 22) {
  console.error(`Cần Node 22 trở lên (máy đang có ${process.version}). Tải bản LTS ở https://nodejs.org rồi chạy lại.`);
  process.exit(1);
}

const run = (cmd, args, opts = {}) =>
  spawnSync(cmd, args, { encoding: 'utf8', ...opts });
const hasGit = run('git', ['--version']).status === 0;
const isGitCopy = fs.existsSync(path.join(SRC, '.git'));
const verFile = path.join(SRC, '.phien-ban');
const doneMark = path.join(SRC, '.da-cai');
const firstInstall = !fs.existsSync(doneMark);

function currentVersion() {
  if (fs.existsSync(path.join(SRC, '.git'))) return run('git', ['-C', SRC, 'rev-parse', 'HEAD']).stdout.trim();
  try { return fs.readFileSync(verFile, 'utf8').trim(); } catch { return ''; }
}

function fail(msg) {
  // Chế độ --quiet: lỗi mạng không được chặn việc làm video, chỉ ghi một dòng.
  if (quiet) { console.log(`CAP_NHAT_LOI: ${msg}`); process.exit(0); }
  console.error(msg); process.exit(1);
}

// App chạy lệnh trong vùng cách ly (Codex, sandbox của Claude Code) không cho ghi ra ngoài thư mục dự án.
const BLOCKED = /EPERM|EACCES|EROFS|Operation not permitted|Permission denied|Read-only file system/i;
function blocked(detail) {
  const msg = `app đang chặn quyền ghi vào ${SRC} hoặc thư mục skill (${detail}). `
    + `Chạy lại lệnh này ngoài vùng cách ly, hoặc dán vào Terminal: node ${path.join(SRC, 'cap-nhat.mjs')}`;
  if (quiet) { console.log(`CAP_NHAT_BI_CHAN: ${msg}`); process.exit(0); }
  console.error(msg); process.exit(1);
}
process.on('uncaughtException', (e) => {
  if (BLOCKED.test(`${e.code} ${e.message}`)) blocked(e.code || e.message);
  fail(e.message);
});

async function updateByGit(before) {
  if (!isGitCopy) {
    const r = run('git', ['clone', '--depth', '50', '-b', BRANCH, GIT_URL, SRC], { stdio: quiet ? 'pipe' : 'inherit' });
    if (r.status !== 0) fail(`Không tải được bộ skill từ ${GIT_URL}. Kiểm tra mạng, hoặc nếu repo để riêng tư thì đăng nhập GitHub (gh auth login) bằng tài khoản đã được mời.`);
    return;
  }
  const r = run('git', ['-C', SRC, 'pull', '--ff-only', '-q', 'origin', BRANCH]);
  if (r.status !== 0) {
    if (BLOCKED.test(r.stderr || '')) blocked('git pull');
    const lines = (r.stderr || '').trim().split('\n');
    fail(`Không cập nhật được: ${lines.find((l) => l.startsWith('fatal')) || lines[0]}`);
  }
  const after = currentVersion();
  if (before && after !== before) {
    const lg = run('git', ['-C', SRC, 'log', '--format=- %s (%cd)', '--date=format:%d/%m %H:%M', `${before}..${after}`]).stdout.trim();
    if (lg) console.log(`Thay đổi:\n${lg}`);
  }
}

async function updateByTarball(before) {
  // Máy không có git: tải bản nén của repo (chỉ dùng được khi repo công khai).
  const api = `https://api.github.com/repos/${REPO}/commits/${BRANCH}`;
  let sha;
  try {
    const res = await fetch(api, { headers: { Accept: 'application/vnd.github.sha', 'User-Agent': 'bo-skill-video' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    sha = (await res.text()).trim();
  } catch (e) { fail(`Không kiểm tra được bản mới (${e.message}). Máy chưa có git: cài git, hoặc nhờ người quản lý để repo công khai.`); }
  if (sha === before) return;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bo-skill-'));
  const tgz = path.join(tmp, 'repo.tar.gz');
  const res = await fetch(`https://codeload.github.com/${REPO}/tar.gz/${sha}`);
  if (!res.ok) fail(`Tải bản nén lỗi HTTP ${res.status}`);
  fs.writeFileSync(tgz, Buffer.from(await res.arrayBuffer()));
  const x = run('tar', ['-xzf', tgz, '-C', tmp], { shell: false });
  if (x.status !== 0) fail(`Giải nén lỗi: ${x.stderr}`);
  const dir = fs.readdirSync(tmp).map((d) => path.join(tmp, d)).find((d) => fs.statSync(d).isDirectory());
  fs.rmSync(SRC, { recursive: true, force: true });
  fs.cpSync(dir, SRC, { recursive: true });
  fs.writeFileSync(verFile, sha + '\n');
  fs.rmSync(tmp, { recursive: true, force: true });
}

const before = currentVersion();
log(firstInstall ? `Đang cài bộ skill video vào ${SRC} ...` : 'Đang kiểm tra bản mới ...');
if (hasGit && (isGitCopy || !fs.existsSync(SRC))) await updateByGit(before);
else await updateByTarball(before);
const after = currentVersion();
const changed = after && after !== before;

// Chép skill vào chỗ Claude và Codex đọc (luôn chép lại, để sửa cả bản bị xoá hay sửa tay).
const skills = fs.readdirSync(path.join(SRC, 'skills')).filter((s) => fs.existsSync(path.join(SRC, 'skills', s, 'SKILL.md')));
for (const base of TARGETS) {
  fs.mkdirSync(base, { recursive: true });
  for (const s of skills) {
    fs.rmSync(path.join(base, s), { recursive: true, force: true });
    fs.cpSync(path.join(SRC, 'skills', s), path.join(base, s), { recursive: true });
  }
}

const short = after.slice(0, 7);
if (firstInstall) {
  console.log(`Đã cài bộ skill video bản ${short}: ${skills.join(', ')}`);
  console.log(`Đã chép vào: ${TARGETS.join(' | ')}`);
  if (!process.env.BO_SKILL_SKIP_HYPERFRAMES) {
    console.log('Cài HyperFrames và skill của HyperFrames (có câu hỏi thì cứ chọn mặc định) ...');
    const hf = (args) => spawnSync('npx', ['--yes', 'hyperframes', ...args], { stdio: 'inherit', shell: win }).status === 0;
    if (!(hf(['--version']) && hf(['skills']))) console.log('Chưa cài được HyperFrames. Chạy tay: npx --yes hyperframes skills');
  }
  fs.writeFileSync(doneMark, new Date().toISOString() + '\n');
  console.log('Xong. Mở cuộc trò chuyện MỚI trong Claude Code hoặc Codex rồi gõ: kiểm tra cài đặt quy trình video');
} else if (changed) {
  console.log(`CAP_NHAT: đã lên bản mới ${before.slice(0, 7)} → ${short}. Đọc lại các SKILL.md trong ${path.join(SRC, 'skills')} trước khi làm tiếp.`);
} else {
  log(`Bộ skill video đang ở bản mới nhất (${short}).`);
}
