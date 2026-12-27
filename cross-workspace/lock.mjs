import { createHash, randomUUID } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'

// Generate a batch for the authenticated Sheets connector. Never store tokens here.
function coordinates({ book, scene, sheet, row, column }) {
  for (const id of [book, scene]) assert(/^[\w-]+$/.test(id ?? ''), 'Missing book or scene ID')
  for (const n of [sheet, row, column]) assert(Number.isSafeInteger(n) && n >= 0)
  assert(row >= 2 && column >= 2, 'Use one-based row and owner column')
  return {
    name: 'TV_LOCK_' + createHash('sha256').update(scene).digest('hex'),
    range: { sheetId: sheet, startRowIndex: row - 1, endRowIndex: row,
      startColumnIndex: column - 1, endColumnIndex: column + 1 }
  }
}

function batch(receipt, release) {
  const { book, owner, time, id } = receipt
  const { name, range } = coordinates(receipt)
  assert(/^tv_[a-f0-9]{32}$/.test(id))
  // Sheets can silently ignore a delete for a missing ID. Require an update
  // of this exact acquisition first so a replay fails before clearing cells.
  const guards = release
    ? [{ updateNamedRange: { namedRange: { namedRangeId: id, name }, fields: 'name' } },
       { deleteNamedRange: { namedRangeId: id } }]
    : [{ addNamedRange: { namedRange: { namedRangeId: id, name, range } } }]
  const values = [owner, time].map(stringValue => release ? {} : { userEnteredValue: { stringValue } })
  return { spreadsheet_id: book, requests: [
    ...guards, { updateCells: { range, rows: [{ values }], fields: 'userEnteredValue' } }
  ] }
}

export function claim(target, owner, now = new Date()) {
  assert(typeof owner === 'string' && owner.trim() && !/[\r\n]/.test(owner))
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Ho_Chi_Minh', dateStyle: 'short', timeStyle: 'short'
  }).format(now).replace(',', '')
  const receipt = { ...target, owner, time, id: 'tv_' + randomUUID().replaceAll('-', '') }
  return { receipt, batch: batch(receipt, false) }
}

export function release(receipt, current) {
  for (const key of ['book', 'scene', 'sheet', 'row', 'column', 'owner', 'time']) {
    assert.equal(current[key], receipt[key], 'Lock changed. Stop.')
  }
  return batch(receipt, true)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [action, ...paths] = process.argv.slice(2)
  const read = path => JSON.parse(readFileSync(path, 'utf8'))
  assert(['claim', 'release'].includes(action))
  const current = read(paths[0])
  if (action === 'claim') {
    assert(current.owner === '' && current.time === '', 'Scene busy')
    console.log(JSON.stringify(claim(current, paths[1])))
  } else {
    console.log(JSON.stringify(release(read(paths[1]), current)))
  }
}
