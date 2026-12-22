// Node 22+. Read private input locally. Never emit transcript text or local paths.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';

function index(ep) {
  assert.ok(typeof ep.id === 'string' && ep.id.trim());
  assert.ok(Array.isArray(ep.parts));
  const grams = new Map();
  for (const { at, text, shared = false } of ep.parts) {
    assert.ok(typeof at === 'string' && at.trim() && typeof text === 'string');
    assert.equal(typeof shared, 'boolean');
    if (shared) continue;
    const words = text.normalize('NFC').toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];
    for (let i = 0; i + 5 <= words.length; i++) {
      const key = words.slice(i, i + 5).join(' ');
      if (!grams.has(key)) grams.set(key, at);
    }
  }
  return grams;
}

export function compare({ current, previous, files = [] }) {
  const now = index(current);
  const seen = new Set([current.id.trim().normalize('NFC')]);
  const pairs = [];
  for (const ep of previous) {
    const id = ep.id.trim().normalize('NFC');
    assert.ok(!seen.has(id), 'Duplicate episode ID');
    seen.add(id);
    const past = index(ep);
    const hits = new Map();
    let common = 0;
    for (const [key, at] of now) {
      if (!past.has(key)) continue;
      common++;
      const before = past.get(key);
      const k = JSON.stringify([at, before]);
      if (!hits.has(k)) hits.set(k, { at, before, count: 0 });
      hits.get(k).count++;
    }
    pairs.push({ id, previousGrams: past.size, common,
      coveragePct: now.size && past.size ? +(100 * common / now.size).toFixed(2) : null,
      topLocations: [...hits.values()].sort((a,b) => b.count - a.count).slice(0,5) });
  }
  const evidence = files.map(({ label, path }) => {
    assert.ok(typeof label === 'string' && label.trim());
    const data = readFileSync(path);
    return { label, bytes: data.length, sha256: createHash('sha256').update(data).digest('hex') };
  });
  return { episode: current.id, currentGrams: now.size,
    comparable: pairs.some(p => p.coveragePct !== null), pairs, evidence };
}

if (process.argv[2] === '--test') {
  const ep = (id, text) => ({ id, parts: [{ at: 'C1', text },
    { at: 'intro', text: 'bỏ qua phần này cùng nhau', shared: true }] });
  const current = ep('A','Một hai ba bốn năm sáu');
  const run = (...previous) => compare({ current, previous });
  const r = run(ep('B','MỘT, hai ba bốn năm'.normalize('NFD')), ep('C','a b c d e'), ep('D','ít'));
  assert.deepEqual(r.pairs.map(p => p.coveragePct), [50,0,null]);
  assert.equal(r.pairs[0].topLocations[0].before, 'C1');
  assert.equal(run().comparable, false);
  assert.throws(() => run(current), /Duplicate/);
  assert.equal(run({...current,id:'E'}).pairs[0].coveragePct,100);
  console.log('OK');
} else if (process.argv[2]) {
  console.log(JSON.stringify(compare(JSON.parse(readFileSync(process.argv[2], 'utf8'))), null, 2));
}
