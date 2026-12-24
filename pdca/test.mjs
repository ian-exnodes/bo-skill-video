import { test } from 'node:test'
import assert from 'node:assert/strict'
import { next } from './run.mjs'
import {readFileSync, readdirSync} from 'node:fs'
const state = (events, maxFixes) => next({scene:'fixture',events,maxFixes})
const plan = {type:'plan',scope:'fix approved timing',approved:true,lockVerified:true,tracks:['vfx','voice']}
const build = {type:'build',version:'v1'}
const fix = {kind:'fix',inScope:true,owner:'sfx',at:'00:01',detail:'late'}
const review = (version,issues=[],extra={})=>({type:'review',version,issues,coverage:'00:00-00:04',evidence:'test fixture',played:true,audioChecked:true,checkPassed:true,rechecked:true,...extra})
const repair = (base,version)=>({type:'repair',base,version,change:'shift cue'})
const start=[plan,build], failed=[...start,review('v1',[fix])], second=[...failed,repair('v1','v2')]
test('all roles present',()=>{
  const dir=new URL('../.codex/agents/',import.meta.url)
  const roles=['director','editor','qa_qc','sfx','supervisor','vfx','voice']
  assert.deepEqual(readdirSync(dir).sort(),roles.map(x=>x+'.toml'))
  for(const name of roles) assert.ok(readFileSync(new URL(name+'.toml',dir),'utf8').includes('name = "'+name+'"'))
})
test('route and order',()=>{
  assert.deepEqual(state([]).roles,['director'])
  assert.deepEqual(state([plan]).roles,['vfx','voice','editor'])
  assert.deepEqual(state(start).roles,['qa_qc'])
  assert.deepEqual(state(failed).roles,['sfx','editor'])
  assert.equal(state(second).pending[0].at,'00:01')
  assert.equal(state([...second,review('v2')]).step,'preview')
})
test('no approval or no lock',()=>{
  for(const field of ['approved','lockVerified']) assert.equal(state([{...plan,[field]:false}]).step,'hold')
})
test('cannot skip review, reuse version, mix revisions, or resume after preview',()=>{
  for(const events of [[plan,review('v1')],[...failed,repair('v1','v1')],[...failed,repair('v0','v2')],
    [...second,review('v1')],[...start,review('v1'),build]]) assert.throws(()=>state(events))
})
test('incomplete QA is never a pass',()=>{
  for(const extra of [{played:false},{audioChecked:false},{checkPassed:false},{coverage:''},{evidence:' '},{rechecked:false}])
    assert.equal(state([...second,review('v2',[],extra)]).step,'hold')
})
test('decision and scope',()=>{
  for(const issue of [{...fix,inScope:false},{...fix,kind:'decision'}])
    assert.equal(state([...start,review('v1',[issue])]).step,'hold')
  assert.equal(state([...start,review('v1',[{...fix,kind:'note'}])]).notes.length,1)
})
test('bad input cannot pass',()=>{
  for(const issue of [{...fix,kind:'pass'},{...fix,owner:'supervisor'},{...fix,at:''}])
    assert.throws(()=>state([...start,review('v1',[issue])]))
  assert.throws(()=>state([],3))
  assert.throws(()=>state([{...plan,tracks:['wrong']}]))
})
test('stop after two repair rounds or configured lower limit',()=>{
  assert.equal(state(failed,0).step,'hold')
  const twice=[...second,review('v2',[fix])]
  assert.equal(state(twice,1).step,'hold')
  assert.equal(state(twice).step,'repair')
  assert.equal(state([...twice,repair('v2','v3'),review('v3',[fix])]).step,'hold')
})
test('replay example through CLI and check exit codes',async()=>{
  const {spawnSync}=await import('node:child_process')
  const {fileURLToPath}=await import('node:url')
  const sample=new URL('./example.json',import.meta.url)
  const data=JSON.parse(readFileSync(sample,'utf8'))
  assert.equal(state(data.events).step,'preview')
  const cli=fileURLToPath(new URL('./run.mjs',import.meta.url))
  const {mkdtempSync,writeFileSync,rmSync}=await import('node:fs')
  const {tmpdir}=await import('node:os')
  const {join}=await import('node:path')
  const dir=mkdtempSync(join(tmpdir(),'video-test-'))
  try {
    const file=join(dir,'events.json')
    const run=events=>{
      writeFileSync(file,JSON.stringify({scene:'test',events}))
      return spawnSync(process.execPath,[cli,file],{encoding:'utf8'})
    }
    assert.equal(run([...second,review('v1')]).status,1)
    assert.equal(run([...second,review('v2',[],{rechecked:false})]).status,2)
  } finally {rmSync(dir,{recursive:true,force:true})}
  const success=spawnSync(process.execPath,[cli,fileURLToPath(sample)],{encoding:'utf8'})
  assert.equal(success.status,0)
  assert.equal(JSON.parse(success.stdout).version,'demo-v2')
})
