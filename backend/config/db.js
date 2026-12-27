const {MongoClient,ObjectId}=require('mongodb');
let cached;
async function db(){if(cached)return cached;const uri=process.env.MONGODB_URI;if(!uri)throw new Error('MONGODB_URI missing');const client=new MongoClient(uri);await client.connect();cached=client.db(process.env.MONGODB_DB||'naser_bank_demo');await cached.collection('users').createIndex({email:1},{unique:true}).catch(()=>{});return cached;}
module.exports={db,ObjectId};
