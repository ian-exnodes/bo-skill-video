// Pure replay. The task owns one private JSON event log per scene and brief.
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const owners = ['editor', 'vfx', 'sfx', 'voice']
const present = x => typeof x === 'string' && x.trim().length > 0
function requireThat(ok, msg) {
  if (!ok) throw new Error(msg)
}
export function next({scene, events, maxFixes = 2}) {
  requireThat(present(scene) && Array.isArray(events), 'Cần scene và events')
  requireThat(Number.isSafeInteger(maxFixes) && maxFixes >= 0 && maxFixes <= 2, 'maxFixes phải từ 0 đến 2')
  let step = 'plan', roles = ['director'], fixes = 0, version = null
  let pending = [], reason = '', notes = []
  const seen = new Set()
  for (const e of events) {
    requireThat(['plan', 'build', 'review', 'repair'].includes(step), 'Đã kết thúc vòng này')
    requireThat(e?.type === step, 'Chờ sự kiện '+step)
    if (step === 'plan') {
      requireThat(present(e.scope) && Array.isArray(e.tracks) &&
        e.tracks.every(r => owners.includes(r) && r !== 'editor'), 'Thiếu phạm vi hoặc sai track')
      if (e.approved !== true || e.lockVerified !== true) {
        step = 'hold'; roles = ['supervisor']; reason = 'Cần xác minh phê duyệt và giữ cảnh'
      } else {
        step = 'build'; roles = [...new Set(e.tracks), 'editor']
      }
    } else if (step === 'build' || step === 'repair') {
      requireThat(present(e.version) && !seen.has(e.version), 'Cần mã bản dựng mới')
      if (step === 'repair') {
        requireThat(e.base === version && present(e.change), 'Sai bản gốc hoặc thiếu mô tả sửa')
      }
      seen.add(e.version)
      version = e.version
      step = 'review'; roles = ['qa_qc']
    } else {
      requireThat(e.version === version, 'QA sai phiên bản')
      requireThat(Array.isArray(e.issues), 'Cần mảng issues')
      for (const i of e.issues) {
        requireThat(['fix','decision','note'].includes(i?.kind) && present(i.detail) &&
          present(i.at), 'Thiếu loại, mốc hoặc mô tả lỗi')
        if (i.kind === 'fix') requireThat(owners.includes(i.owner), 'Sai vai trò sửa')
      }
      notes = e.issues.filter(i => i.kind === 'note')
      pending = e.issues.filter(i => i.kind !== 'note')
      roles = ['supervisor']
      if (e.played !== true || e.audioChecked !== true || e.checkPassed !== true ||
          !present(e.evidence) || !present(e.coverage) ||
          (fixes > 0 && e.rechecked !== true)) {
        step = 'hold'; reason = 'Chưa đủ kiểm tra hoặc bằng chứng trên bản này'
      } else if (pending.some(i => i.kind === 'decision' || i.inScope !== true)) {
        step = 'hold'; reason = 'Cần người quyết định phạm vi hoặc nội dung'
      } else if (!pending.length) {
        step = 'preview'
      } else if (fixes >= maxFixes) {
        step = 'hold'; reason = 'Hết số vòng sửa, còn lỗi'
      } else {
        step = 'repair'; fixes++
        roles = [...new Set(pending.map(i => i.owner).filter(r => r !== 'editor')), 'editor']
      }
    }
  }
  return {scene, step, roles, version, fixes, pending, notes, reason}
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length !== 3) throw new Error('node pdca/run.mjs <file.json>')
    const state = next(JSON.parse(readFileSync(process.argv[2], 'utf8')))
    console.log(JSON.stringify(state, null, 2))
    if (state.step === 'hold') process.exitCode = 2
  } catch (err) {
    console.error(err.message)
    process.exitCode = 1
  }
}
