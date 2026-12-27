const crypto=require('crypto');
const secret=process.env.JWT_SECRET||'naser-bank-demo-secret';
function hashPassword(p,s=crypto.randomBytes(16).toString('hex')){return s+':'+crypto.scryptSync(String(p),s,64).toString('hex');}
function verifyPassword(p,h){if(!h||!h.includes(':'))return false;const[s,x]=h.split(':');const y=crypto.scryptSync(String(p),s,64);return crypto.timingSafeEqual(Buffer.from(x,'hex'),y);}
function sign(u){const p=Buffer.from(JSON.stringify({id:String(u._id),email:u.email,role:u.role,exp:Date.now()+7*86400000})).toString('base64url');return p+'.'+crypto.createHmac('sha256',secret).update(p).digest('base64url');}
function auth(req){try{const t=(req.headers.authorization||'').replace('Bearer ','');const[p,s]=t.split('.');if(crypto.createHmac('sha256',secret).update(p).digest('base64url')!==s)return null;const u=JSON.parse(Buffer.from(p,'base64url').toString());return u.exp>Date.now()?u:null;}catch(e){return null;}}
function pub(u){return{id:String(u._id),name:u.name,email:u.email,phone:u.phone||'',accountNumber:u.accountNumber,role:u.role,status:u.status||'active',balance:u.balance||0,createdAt:u.createdAt};}
async function ensureAdmin(database){const email=(process.env.ADMIN_EMAIL||'admin@naserbank.demo').toLowerCase();const ex=await database.collection('users').findOne({email});if(ex)return;await database.collection('users').insertOne({name:process.env.ADMIN_NAME||'Naser Bank Admin',email,passwordHash:hashPassword(process.env.ADMIN_PASSWORD||'admin123'),phone:'',accountNumber:'NB-ADMIN-001',role:'admin',status:'active',balance:0,createdAt:new Date()});}
module.exports={hashPassword,verifyPassword,sign,auth,pub,ensureAdmin};
