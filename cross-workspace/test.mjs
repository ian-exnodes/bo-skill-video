import test from 'node:test'
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { mkdtempSync, mkdirSync, writeFileSync, cpSync, rmSync, symlinkSync } from 'node:fs'
import { claim, release } from './lock.mjs'
import { baseDigest, transfer } from './handoff.mjs'

const target = { book: 'sample', sheet: 0, scene: 'scene-03', row: 6, column: 3 }
const named = a => a.batch.requests[0].addNamedRange.namedRange
test('same scene competes by name, acquisitions have distinct receipts', () => {
  const a = claim(target, 'A', new Date('2026-01-02T19:15Z'))
  const b = claim(target, 'B')
  assert.equal(a.receipt.time, '03/01/2026 02:15')
  assert.equal(named(a).name, named(b).name)
  assert.notEqual(named(a).namedRangeId, named(b).namedRangeId)
  assert.notEqual(named(a).name, named(claim({ ...target, scene: 'scene-04' }, 'B')).name)
  assert.deepEqual(named(a).range, { sheetId: 0, startRowIndex: 5, endRowIndex: 6,
    startColumnIndex: 2, endColumnIndex: 4 })
  assert.equal(a.batch.requests[1].updateCells.fields, 'userEnteredValue')
})

test('release guards the current owner, row and exact acquisition before clearing', () => {
  const { receipt } = claim(target, 'A')
  for (const change of [{ owner: 'B' }, { row: 7 }, { scene: 'other' }, { book: 'other' }]) {
    assert.throws(() => release(receipt, { ...receipt, ...change }))
  }
  const [guard, del, clear] = release(receipt, receipt).requests
  assert.equal(guard.updateNamedRange.namedRange.namedRangeId, receipt.id)
  assert.equal(del.deleteNamedRange.namedRangeId, receipt.id)
  assert.deepEqual(clear.updateCells.rows[0].values, [{}, {}])
})

const skill = 'a'.repeat(40)
async function sample(t) {
  const root = mkdtempSync(join(tmpdir(), 'video-ab-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const [src, a, b, fresh, m] = ['source','A','B','fresh','manifest.json'].map(p => join(root, p))
  mkdirSync(join(src, 'assets'), { recursive: true })
  writeFileSync(join(src, 'assets', 'a.txt'), 'A')
  writeFileSync(join(src, 'watch.html'), 'old')
  const base = await baseDigest(src)
  for (const dir of [a, fresh]) cpSync(src, dir, { recursive: true })
  writeFileSync(join(a, 'watch.html'), 'draft')
  const make = (...args) => transfer('make', a, m, 'scene', skill, base, 'draft1', ...args)
  const { digest } = await make('watch.html')
  cpSync(a, b, { recursive: true })
  const verify = (scene = 'scene', sha = skill) => transfer('verify', b, m, scene, sha, digest, fresh)
  return { a, b, fresh, m, make, verify }
}

test('independent export, delivery and refresh, exclusive manifest', async t => {
  const x = await sample(t)
  assert.deepEqual(await x.verify(), { verified: true, entry: 'watch.html', task: 'draft1' })
  await assert.rejects(x.make('watch.html'), /EEXIST/)
  await assert.rejects(x.make('../watch.html'), /Unknown HTML/)
})
test('rejects mismatched context and new source', async t => {
  const x = await sample(t)
  await assert.rejects(x.verify('other'), /Wrong scene/)
  await assert.rejects(x.verify('scene', 'b'.repeat(40)), /Wrong scene/)
  writeFileSync(join(x.fresh, 'assets', 'a.txt'), 'changed')
  await assert.rejects(x.verify(), /Source changed/)
})
test('rejects altered payload or manifest', async t => {
  const x = await sample(t)
  writeFileSync(join(x.b, 'watch.html'), 'tampered')
  await assert.rejects(x.verify(), /Draft files changed/)
  writeFileSync(x.m, '{}')
  await assert.rejects(x.verify(), /Manifest digest/)
})
test('refuses links, credentials and ambiguous names', async t => {
  const x = await sample(t)
  for (const name of ['.env', 'credentials.json', 'WATCH.html']) {
    const p = join(x.b, name)
    writeFileSync(p, 'test')
    await assert.rejects(x.verify(), /Remove hidden|Ambiguous/)
    rmSync(p)
  }
  symlinkSync(x.a, join(x.b, 'link'))
  await assert.rejects(x.verify(), /Links/)
})
