const UserModel={collection:'users',findByEmail:(db,email)=>db.collection('users').findOne({email}),findById:(db,ObjectId,id)=>db.collection('users').findOne({_id:new ObjectId(id)})};
const TransactionModel={collection:'transactions',listForUser:(db,userId)=>db.collection('transactions').find({userId}).sort({createdAt:-1}).limit(50).toArray()};
const LoanModel={collection:'loans'};
const CardModel={collection:'cards'};
module.exports={UserModel,TransactionModel,LoanModel,CardModel};
