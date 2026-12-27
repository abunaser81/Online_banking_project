const { MongoClient, ObjectId } = require('mongodb');
const crypto = require('crypto');
let cached;
async function db(){
  if(!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not configured');
  if(!cached){ cached = new MongoClient(process.env.MONGODB_URI).connect(); }
  const client = await cached;
  return client.db(process.env.MONGODB_DB || 'online_banking');
}
const secret = () => process.env.JWT_SECRET || 'dev-only-change-me';
function hashPassword(p){ const s=crypto.randomBytes(16).toString('hex'); return s+':'+crypto.scryptSync(p,s,64).toString('hex'); }
function verifyPassword(p,stored){ const [s,h]=String(stored||'').split(':'); if(!s||!h) return false; const c=crypto.scryptSync(p,s,64); return crypto.timingSafeEqual(c,Buffer.from(h,'hex')); }
function sign(u){ const payload=Buffer.from(JSON.stringify({id:String(u._id),email:u.email,role:u.role,exp:Date.now()+7*864e5})).toString('base64url'); const sig=crypto.createHmac('sha256',secret()).update(payload).digest('base64url'); return payload+'.'+sig; }
function auth(req){ const t=(req.headers.authorization||'').replace('Bearer ',''); const [p,s]=t.split('.'); if(!p||!s) return null; const exp=crypto.createHmac('sha256',secret()).update(p).digest('base64url'); if(s!==exp) return null; const d=JSON.parse(Buffer.from(p,'base64url').toString()); return d.exp>Date.now()?d:null; }
const pub=u=>({id:String(u._id),name:u.name,email:u.email,phone:u.phone||'',role:u.role,status:u.status||'active',accountNumber:u.accountNumber,balance:u.balance||0,createdAt:u.createdAt});
async function ensureAdmin(database){
  const email=(process.env.ADMIN_EMAIL||'').toLowerCase(); const password=process.env.ADMIN_PASSWORD;
  if(!email||!password) return;
  const users=database.collection('users'); const existing=await users.findOne({email});
  if(!existing) await users.insertOne({name:process.env.ADMIN_NAME||'Bank Administrator',email,phone:'',passwordHash:hashPassword(password),role:'admin',status:'active',accountNumber:'ADMIN-001',balance:0,createdAt:new Date()});
  else if(existing.role!=='admin') await users.updateOne({_id:existing._id},{$set:{role:'admin',status:'active'}});
}
module.exports = async (req,res)=>{
  res.setHeader('Cache-Control','no-store');
  const action=(req.query&&req.query.action)||'health';
  try{
    const database=await db(); const users=database.collection('users'); const txs=database.collection('transactions');
    await users.createIndex({email:1},{unique:true}); await users.createIndex({accountNumber:1},{unique:true});
    await ensureAdmin(database);
    if(action==='health') return res.json({ok:true,service:'Online Banking API',database:'connected',time:new Date().toISOString()});
    const body=typeof req.body==='string'?JSON.parse(req.body||'{}'):(req.body||{});
    if(action==='register'&&req.method==='POST'){
      const name=String(body.name||'').trim(); const email=String(body.email||'').trim().toLowerCase(); const password=String(body.password||''); const phone=String(body.phone||'').trim();
      if(name.length<2||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)||password.length<8) return res.status(400).json({error:'Enter your name, a valid email and a password of at least 8 characters.'});
      if(await users.findOne({email})) return res.status(409).json({error:'An account with this email already exists. Please log in.'});
      let accountNumber; do{ accountNumber='10'+Math.floor(10000000+Math.random()*90000000); }while(await users.findOne({accountNumber}));
      const user={name,email,phone,passwordHash:hashPassword(password),role:'customer',status:'active',accountNumber,balance:1000,createdAt:new Date()};
      const r=await users.insertOne(user); user._id=r.insertedId;
      await txs.insertOne({userId:r.insertedId,type:'welcome_bonus',amount:1000,balanceAfter:1000,note:'Welcome bonus',createdAt:new Date()});
      return res.status(201).json({token:sign(user),user:pub(user)});
    }
    if(action==='login'&&req.method==='POST'){
      const email=String(body.email||'').trim().toLowerCase(); const user=await users.findOne({email});
      if(!user||!verifyPassword(String(body.password||''),user.passwordHash)) return res.status(401).json({error:'Invalid email or password.'});
      if(user.status==='frozen'&&user.role!=='admin') return res.status(403).json({error:'This account is frozen. Please contact the bank.'});
      return res.json({token:sign(user),user:pub(user)});
    }
    const session=auth(req); if(!session) return res.status(401).json({error:'Please log in again.'});
    const me=await users.findOne({_id:new ObjectId(session.id)}); if(!me) return res.status(401).json({error:'Account not found.'});
    if(action==='me'){
      const transactions=await txs.find({userId:me._id}).sort({createdAt:-1}).limit(50).toArray();
      return res.json({user:pub(me),transactions:transactions.map(t=>({...t,_id:String(t._id),userId:String(t.userId)}))});
    }
    if(['deposit','withdraw','transfer'].includes(action)&&req.method==='POST'){
      if(me.status==='frozen') return res.status(403).json({error:'This account is frozen.'});
      const amount=Math.round(Number(body.amount)*100)/100;
      if(!Number.isFinite(amount)||amount<=0||amount>1000000) return res.status(400).json({error:'Enter a valid amount.'});
      if(action==='deposit'){
        const r=await users.findOneAndUpdate({_id:me._id},{$inc:{balance:amount}},{returnDocument:'after'});
        await txs.insertOne({userId:me._id,type:'deposit',amount,balanceAfter:r.balance,note:String(body.note||'Deposit'),createdAt:new Date()});
        return res.json({user:pub(r),message:'Deposit successful.'});
      }
      if((me.balance||0)<amount) return res.status(400).json({error:'Insufficient balance.'});
      if(action==='withdraw'){
        const r=await users.findOneAndUpdate({_id:me._id,balance:{$gte:amount}},{$inc:{balance:-amount}},{returnDocument:'after'});
        if(!r) return res.status(400).json({error:'Insufficient balance.'});
        await txs.insertOne({userId:me._id,type:'withdraw',amount:-amount,balanceAfter:r.balance,note:String(body.note||'Withdrawal'),createdAt:new Date()});
        return res.json({user:pub(r),message:'Withdrawal successful.'});
      }
      const to=await users.findOne({accountNumber:String(body.toAccount||'').trim()});
      if(!to||String(to._id)===String(me._id)) return res.status(400).json({error:'Recipient account not found.'});
      const sender=await users.findOneAndUpdate({_id:me._id,balance:{$gte:amount}},{$inc:{balance:-amount}},{returnDocument:'after'});
      if(!sender) return res.status(400).json({error:'Insufficient balance.'});
      const recipient=await users.findOneAndUpdate({_id:to._id},{$inc:{balance:amount}},{returnDocument:'after'});
      await txs.insertMany([{userId:me._id,type:'transfer_out',amount:-amount,balanceAfter:sender.balance,note:'Transfer to '+to.name+' ('+to.accountNumber+')',createdAt:new Date()},{userId:to._id,type:'transfer_in',amount,balanceAfter:recipient.balance,note:'Transfer from '+me.name+' ('+me.accountNumber+')',createdAt:new Date()}]);
      return res.json({user:pub(sender),message:'Transfer successful to '+to.name+'.'});
    }
    if(action.startsWith('admin')){
      if(me.role!=='admin') return res.status(403).json({error:'Admin access only.'});
      if(action==='admin'){
        const all=await users.find({}).sort({createdAt:-1}).limit(200).toArray();
        const recent=await txs.find({}).sort({createdAt:-1}).limit(50).toArray();
        const customers=all.filter(u=>u.role!=='admin');
        return res.json({stats:{customers:customers.length,totalBalance:customers.reduce((s,u)=>s+(u.balance||0),0),transactions:await txs.countDocuments(),frozen:customers.filter(u=>u.status==='frozen').length},users:all.map(pub),transactions:recent.map(t=>({...t,_id:String(t._id),userId:String(t.userId)}))});
      }
      if(action==='admin-toggle'&&req.method==='POST'){
        const target=await users.findOne({_id:new ObjectId(String(body.id))});
        if(!target||target.role==='admin') return res.status(400).json({error:'Cannot change this account.'});
        const status=target.status==='frozen'?'active':'frozen';
        await users.updateOne({_id:target._id},{$set:{status}});
        return res.json({message:target.name+' is now '+status+'.'});
      }
    }
    return res.status(404).json({error:'Unknown API action.'});
  }catch(e){ console.error(e); return res.status(500).json({error:'Server error. Please try again later.'}); }
};
