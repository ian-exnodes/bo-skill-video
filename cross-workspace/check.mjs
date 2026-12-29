import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const cwd = fileURLToPath(new URL('../', import.meta.url))
const git = (...args) => execFileSync('git', args, {
  cwd, timeout: 30000, encoding: 'utf8', env: { ...process.env, GIT_TERMINAL_PROMPT: '0' }
}).trim()
const branch = process.argv[2] ?? 'main'
assert(['main', 'pilot/cross-workspace'].includes(branch))
const url = 'https://github.com/ian-exnodes/bo-skill-video.git'
const head = git('rev-parse', 'HEAD')
assert.match(head, /^[0-9a-f]{40}$/)
assert.equal(git('status', '--porcelain', '--untracked-files=all'), '', 'Use a clean checkout')
const remote = git('ls-remote', '--exit-code', url, 'refs/heads/' + branch).split(/\s/)[0]
assert.equal(head, remote, 'Wrong or stale checkout. Start separately without resetting local edits.')
console.log(JSON.stringify({ branch, skill: head }))
