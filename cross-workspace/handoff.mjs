import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { createReadStream, lstatSync, realpathSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve, sep } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const repo = dirname(dirname(fileURLToPath(import.meta.url)))
const hash = data => createHash('sha256').update(data).digest('hex')
const inside = (root, path) => path === root || path.startsWith(root + sep)
const blocked = /^(node_modules|_ban-cu|review|credentials?|secrets?|tokens?|id_rsa|id_ed25519)(\.|$)|\.(pem|key|p12|pfx|env|zip|7z|tar|gz)$/i

function external(path) {
  const dir = resolve(path)
  assert(dir !== sep && realpathSync(dir) === dir && !inside(repo, dir) && !inside(dir, repo),
    'Use a real private directory outside the checkout')
  return dir
}

async function snapshot(dir) {
  const files = []
  const seen = new Set()
  async function walk(prefix) {
    for (const name of readdirSync(join(dir, prefix)).sort()) {
      assert(!name.startsWith('.') && !blocked.test(name) && !/[\\:\x00-\x1f]/.test(name),
        'Remove hidden, private, archive and cache files from the export')
      const path = prefix + name
      const key = path.normalize('NFC').toLowerCase()
      assert(!seen.has(key), 'Ambiguous path')
      seen.add(key)
      const full = join(dir, path)
      const stat = lstatSync(full)
      if (stat.isDirectory()) await walk(path + '/')
      else {
        assert(stat.isFile() && stat.nlink === 1, 'Links and special files are unsafe')
        const digest = createHash('sha256')
        for await (const bytes of createReadStream(full)) digest.update(bytes)
        files.push({ path, bytes: stat.size, sha256: digest.digest('hex') })
      }
    }
  }
  await walk('')
  assert(files.length, 'Empty export')
  return files
}

export async function baseDigest(path) {
  return hash(JSON.stringify(await snapshot(external(path))))
}

export async function transfer(mode, folder, manifest, scene, skill, proof, extra, entry) {
  assert(mode === 'make' || mode === 'verify')
  assert(/^[\w-]+$/.test(scene ?? '') && /^[0-9a-f]{40}$/.test(skill ?? ''), 'Invalid scene or skill')
  assert(/^[0-9a-f]{64}$/.test(proof ?? ''), 'Expected independent SHA-256')
  const dir = external(folder)
  external(dirname(resolve(manifest)))
  assert(!inside(dir, resolve(manifest)), 'Keep manifest outside the preview')
  let info
  if (mode === 'make') {
    assert(/^[\w-]+$/.test(extra ?? ''), 'Missing opaque handoff ID')
    info = { version: 1, scene, skill, base: proof, task: extra, entry }
  } else {
    const file = lstatSync(manifest)
    assert(file.isFile() && file.nlink === 1 && file.size <= 8_000_000)
    const raw = readFileSync(manifest)
    assert.equal(hash(raw), proof, 'Manifest digest mismatch')
    info = JSON.parse(raw)
    assert(info.version === 1 && info.scene === scene && info.skill === skill, 'Wrong scene or skill')
    const source = external(extra)
    assert(!inside(dir, source) && !inside(source, dir), 'Use independent downloads')
    assert.equal(await baseDigest(source), info.base, 'Source changed')
  }
  const files = await snapshot(dir)
  assert(files.some(f => f.path === info.entry && /\.html$/i.test(f.path)), 'Unknown HTML entry')
  if (mode === 'verify') {
    assert.deepEqual(files, info.files, 'Draft files changed')
    return { verified: true, entry: info.entry, task: info.task }
  }
  const raw = JSON.stringify({ ...info, files }, null, 2) + '\n'
  assert(Buffer.byteLength(raw) <= 8_000_000)
  writeFileSync(manifest, raw, { flag: 'wx', mode: 0o600 })
  return { digest: hash(raw), files: files.length }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [mode, ...args] = process.argv.slice(2)
  if (mode === 'base') console.log(await baseDigest(args[0]))
  else console.log(JSON.stringify(await transfer(mode, ...args)))
}
