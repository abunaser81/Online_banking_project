const crypto=require('crypto');
const secret=process.env.AUTH_SECRET||'naser-bank-demo-secret';
function hash(p,s=crypto.randomBytes(16).toString('hex')){return s+':'+crypto.scryptSync(String(p),s,32).toString('hex');}
function verify(p,h){if(!h||!h.includes(':'))return false;const[s,x]=h.split(':');return crypto.timingSafeEqual(Buffer.from(x,'hex'),crypto.scryptSync(String(p),s,32));}
function sign(u){const p=Buffer.from(JSON.stringify({id:String(u._id),email:u.email,role:u.role,exp:Date.now()+86400000})).toString('base64url');return p+'.'+crypto.createHmac('sha256',secret).update(p).digest('base64url');}
function auth(req){try{const t=(req.headers.authorization||'').replace('Bearer ','');const[p,s]=t.split('.');if(crypto.createHmac('sha256',secret).update(p).digest('base64url')!==s)return null;const u=JSON.parse(Buffer.from(p,'base64url').toString());return u.exp>Date.now()?u:null;}catch(e){return null;}}
function pub(u){return{id:String(u._id),name:u.name,email:u.email,accountNumber:u.accountNumber,role:u.role,status:u.status||'active',balance:u.balance||0,createdAt:u.createdAt};}
async function ensureAdmin(database){const email=(process.env.ADMIN_EMAIL||'admin@naserbank.demo').toLowerCase();const ex=await database.collection('users').findOne({email});if(ex)return;await database.collection('users').insertOne({name:'Naser Bank Admin',email,passwordHash:hash(process.env.ADMIN_PASSWORD||'admin123'),accountNumber:'NB-ADMIN-001',role:'admin',status:'active',balance:0,createdAt:new Date()});}
module.exports={hash,verify,sign,auth,pub,ensureAdmin};
