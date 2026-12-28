export default {async fetch(req,env){
const url=new URL(req.url)
if(url.pathname==='/art.webp')return new Response(Uint8Array.from(atob(art),c=>c.charCodeAt(0)),{headers:{'Content-Type':'image/webp','Cache-Control':'public,max-age=86400'}})
if(url.pathname==='/signup'){
const bad=()=>new Response('Invalid submission',{status:400})
if(req.method!=='POST'||req.headers.get('origin')!==url.origin||req.headers.get('content-type')!=='application/json'||Number(req.headers.get('content-length'))>24000)return bad()
let data=await req.json().catch(()=>null)
if(!data)return bad()
let {kind,email,name='',message='',consent}=data
if(kind==='application'){
 const {role,phone='',area,availability,experience,portfolio=''}=data
 const allowed=['manager','treasurer','finance','field','county','volunteers','press','digital','events']
 const valid=(s,max,optional=false)=>typeof s==='string' && s.length<=max && (optional||s.trim().length>0)
 if(!allowed.includes(role)||consent!=='on'||!valid(name,90)||!valid(email,200)||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)||!valid(phone,30,true)||!valid(area,100)||!valid(availability,200)||!valid(experience,3000)||!valid(portfolio,500,true))return bad()
 if(portfolio){
   try{const u=new URL(portfolio);if(u.protocol!=='https:'||u.username||u.password)return bad()}catch{return bad()}
 }
 const db=env.DB
 await db.prepare(`CREATE TABLE IF NOT EXISTS campaign_applications (
 id INTEGER PRIMARY KEY, role TEXT NOT NULL, name TEXT NOT NULL, email TEXT NOT NULL,
 phone TEXT, area TEXT, availability TEXT, experience TEXT, portfolio TEXT, consent TEXT,
 received TEXT DEFAULT CURRENT_TIMESTAMP,
 UNIQUE(role,email,name,phone,area,availability,experience,portfolio))`).run()
 await db.prepare(`INSERT OR IGNORE INTO campaign_applications
 (role,name,email,phone,area,availability,experience,portfolio,consent)
 VALUES(?,?,?,?,?,?,?,?,?)`).bind(role,name.trim(),email.toLowerCase(),phone.trim(),area.trim(),availability.trim(),experience.trim(),portfolio.trim(),consent).run()
 return Response.json({ok:true})
}
if(![kind,email,name,message].every(v=>typeof v==='string')||!['volunteer','support','updates','notify','feedback','press'].includes(kind)||consent!=='on'||email.length>200||!/^\S+@[^@\s]+\.\S+$/.test(email)||name.length>90||message.length>1500||(!['updates','notify'].includes(kind)&&!name.trim())||(['press','feedback'].includes(kind)&&!message.trim()))return bad()
const db=env.DB
await db.prepare('CREATE TABLE IF NOT EXISTS submissions (id INTEGER PRIMARY KEY,kind TEXT,email TEXT,name TEXT,message TEXT,consent TEXT,received TEXT DEFAULT CURRENT_TIMESTAMP, UNIQUE(kind,email,name,message))').run()
await db.prepare('INSERT OR IGNORE INTO submissions(kind,email,name,message,consent) VALUES(?,?,?,?,?)').bind(kind,email.toLowerCase(),name.trim(),message.trim(),consent).run()
return Response.json({ok:true})
}
return new Response(page,{headers:{'Content-Type':'text/html;charset=utf-8','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}})
}}
