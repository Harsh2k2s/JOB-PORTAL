//yaha pe mai database connect karunga(db.js me)
const mongoose=require('mongoose');
const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);//iske andar wo URI daal denge[mongoose.connect() ke andar]
        console.log('mongodb connected successfully');//agar connect ho jaayega,to print successfully connected
    }
    catch(error){//agar connect nahi hua to yaha par error print kara dunga
        console.log(error);
    }
}

module.exports = connectDB;//uske baad connectDB ko yaha pe mai export kar dunga