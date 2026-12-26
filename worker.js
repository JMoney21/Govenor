export default {async fetch(req,env){
const url=new URL(req.url)
if(url.pathname==='/art.webp')return new Response(Uint8Array.from(atob(art),c=>c.charCodeAt(0)),{headers:{'Content-Type':'image/webp','Cache-Control':'public,max-age=86400'}})
if(url.pathname==='/signup'){
const bad=()=>new Response('Invalid submission',{status:400})
if(req.method!=='POST'||req.headers.get('origin')!==url.origin||req.headers.get('content-type')!=='application/json'||Number(req.headers.get('content-length'))>10000)return bad()
let data=await req.json().catch(()=>null)
if(!data)return bad()
let {kind,email,name='',message='',consent}=data
if(![kind,email,name,message].every(v=>typeof v==='string')||!['volunteer','support','updates','notify','feedback','press'].includes(kind)||consent!=='on'||email.length>200||!/^\S+@[^@\s]+\.\S+$/.test(email)||name.length>90||message.length>1500||(!['updates','notify'].includes(kind)&&!name.trim())||(['press','feedback'].includes(kind)&&!message.trim()))return bad()
const db=env.DB
await db.prepare('CREATE TABLE IF NOT EXISTS submissions (id INTEGER PRIMARY KEY,kind TEXT,email TEXT,name TEXT,message TEXT,consent TEXT,received TEXT DEFAULT CURRENT_TIMESTAMP, UNIQUE(kind,email,name,message))').run()
await db.prepare('INSERT OR IGNORE INTO submissions(kind,email,name,message,consent) VALUES(?,?,?,?,?)').bind(kind,email.toLowerCase(),name.trim(),message.trim(),consent).run()
return Response.json({ok:true})
}
return new Response(page,{headers:{'Content-Type':'text/html;charset=utf-8','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}})
}}
