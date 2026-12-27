const {MongoClient,ObjectId}=require('mongodb');
let cachedClientPromise;
async function db(){const uri=process.env.MONGODB_URI;if(!uri)throw new Error('Missing MONGODB_URI');if(!cachedClientPromise){const client=new MongoClient(uri);cachedClientPromise=client.connect();}const client=await cachedClientPromise;return client.db(process.env.MONGODB_DB||'online_banking');}
module.exports={db,ObjectId};
