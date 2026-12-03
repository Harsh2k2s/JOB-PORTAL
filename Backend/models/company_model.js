//company ka ek model banayege(company schema ki help se)
const mongoose=require('mongoose');

const companySchema=mongoose.Schema({
    name: { //company ka name (iss company_model me)
        type: String,
        required: true, //required sirf company kaa name hai
        unique:true
    },
    description: { //company ka description (iss company_model me)
        type: String,
    },
    website: { //company ka website (iss company_model me)
        type: String,
    },
    location: { //company ka name (iss company_model me)
        type: String,
    },
    logo: {//yaha company ka logo hoga
        type: String //URL to company logo
    },
    userId: { //yaha userId (jo company register kar rahe ho wo kis user ne company create kiya hai)
        type:mongoose.Schema.Types.ObjectId,
        ref: 'User',  //ye objectId user model se liye hai(matlab iss user ka ObjectId)
        required: true
    }
},{timestamps:true})//or yaha par timestamps:true kar do

//hamne company model banaya hai iss companySchema ki help se & isko export kar di
module.exports = mongoose.model('Company', companySchema);
