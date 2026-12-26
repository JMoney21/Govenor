import {readFileSync, mkdirSync, writeFileSync} from 'node:fs'
const page = readFileSync('public/index.html','utf8')
const art = readFileSync('public/art.webp','base64')
const server = readFileSync('worker.js','utf8')
mkdirSync('dist',{recursive:true})
writeFileSync('dist/index.mjs','const page='+JSON.stringify(page)+';const art='+JSON.stringify(art)+';\n'+server)
