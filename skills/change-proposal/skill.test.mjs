import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const sample=JSON.parse(read('example.json'))
const execute=data=>vm.runInNewContext(read('run.js')+';run(data)',{data},{timeout:1000,codeGeneration:{strings:false,wasm:false}})
test('change-proposal · example and contract',async()=>{
 const manifest=JSON.parse(read('runtime.json'))
 assert.equal(manifest.id,'change-proposal')
 assert.deepEqual(manifest.capabilities,[])
 const out=await execute(sample)
 assert.ok(out.includes("2. Change"),out)
 assert.equal(await execute(sample),out)
})
test('change-proposal · missing or inconsistent data',async()=>{
 for(const bad of [null,{},[],{"problem":"The form accepts an empty field","scope":[],"expected":"Reject empty values","control":"Save a valid value"}])await assert.rejects(execute(bad))
})
