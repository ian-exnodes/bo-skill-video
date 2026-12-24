import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../',import.meta.url))
function local(cmd,...args) {
  const r=spawnSync(cmd,args,{cwd:root,timeout:8000,encoding:'utf8',stdio:['ignore','pipe','pipe']})
  return r.status===0 ? r.stdout.trim().split('\n')[0] : null
}
const files=['AGENTS.md','PROMPT-CHATGPT.md','.agents/skills/team-video/SKILL.md','pdca/run.mjs','pdca/test.mjs','pdca/README.md',
  ...['quy-trinh-video-hyperframes','qa-qc-video','sound-design-sfx','checkpoint-drive-du-an-video',
      'hyperframes-preview-lan','xuat-video-ngan-9x16'].map(name=>'skills/'+name+'/SKILL.md')]
const roles=['supervisor','director','editor','vfx','sfx','voice','qa_qc']
const missing=files.filter(f=>!existsSync(root+f))
for(const role of roles) {
  const path='.codex/agents/'+role+'.toml'
  if(!existsSync(root+path) || !readFileSync(root+path,'utf8').includes('name = "'+role+'"')) missing.push(path)
}
const head=local('git','rev-parse','HEAD')
const cachedMain=local('git','rev-parse','--verify','origin/main')
const hyperframes=local('hyperframes','--version') || local('./node_modules/.bin/hyperframes','--version') ||
  local('npx','--offline','--no-install','hyperframes','--version')
const core=Number(process.versions.node.split('.')[0])>=22 && !missing.length
console.log(JSON.stringify({core,node:process.version,head,cachedMain,roles,missing,hyperframes,
  ffmpeg:local('ffmpeg','-version'),ffprobe:local('ffprobe','-version'),
  unchecked:['live main','subagent availability','Drive','HTTP Preview','playback','Sound','VieNeu-TTS']},null,2))
if(!core) process.exitCode=1
