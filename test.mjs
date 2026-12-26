import app from './dist/index.mjs'
import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
let db=new DatabaseSync(':memory:')
let DB={prepare(sql){let s=db.prepare(sql);return {run:()=>s.run(),bind:(...params)=>({run:()=>s.run(...params)})}}}
const origin='https://example.test'
let html=await (await app.fetch(new Request(origin))).text()
new Function(html.split('<script>')[1].split('</script>')[0])
for(const kind of ['notify','updates','press','feedback','volunteer','support','invalid','updates']){
let res=await app.fetch(new Request(origin+'/signup',{method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify({kind,email:'test@example.org',name:'Test',message:'test',consent:'on'})}),{DB})
assert.equal(res.status,kind==='invalid'?400:200)}
assert.equal(db.prepare('select count(*) as n from submissions').get().n,6)
console.log('passed')
