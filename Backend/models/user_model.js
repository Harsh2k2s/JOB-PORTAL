//yaha mai ek user model banaunga(apne database me)
const mongoose =require('mongoose');
//yaha mai ek user schema banaunga
const userSchema=mongoose.Schema({
    fullname:{ //user ke pass fullname hoga jiska type string hoga,& wo fullname dena required hoga user ko create karne ke liye
        type: String,
        required: true
    },
    email:{ //user ke pass email hoga jiska type string hoga,& wo email dena required hoga user ko create karne ke liye
        type: String,
        required: true,
        unique: true //kyonki email to unique hi hota hai [bcoz ek email se sirf ek account create hona chahiye]
    },
    phoneNumber:{ //user ke pass phoneNumber hoga jiska type Number hoga,& wo phoneNumber dena required hoga user ko create karne ke liye
        type: Number,
        required: true
    },
    password:{
        type: String,
        required: true,
    },
    role:{//jab aaplog signup karoge ya fir login karoge to aaplogo ko Role batana parega(ki aap as a recruiter account create kar rahe ho ya as a student create kar rahe ho)
        type: String,
        enum:['student','recruiter'],//agar aapke pass options aa jaate hai,to enum use karte hai,(yaha aapke pass 2 option hai ya to aap as a student signup karo ya fir as a recuriter signup karo)
        required: true,
    },
    profile:{//yaha aapki profile hogi (profile me kya-kya hoga)
        bio:{type:String},//profile me ek bio hoga, jiska type, string hoga
        skills:[{type:String}],//yaha pe skills aayengi saari(to ye ek arr[] hoga, or iske andar jo item aayega wo string hoga)
        resume:{type:String},//resume hoga, jiska type string hoga(isme basically url rakhenge) [URL to resume file]
        resumeOriginalName:{type: String},//[jo meri resume aayegi harshkumar.pdf usko achieve karne ke liye]
        company:{type:mongoose.Schema.Types.ObjectId, ref:'Company'},//kyonki iski profile me pata honi chahiye company wagairah kon si hai,kisme apply kar raha hai wo
        //yaha pe mai relation generate karaunga between company table and user table=> to isme uska id store kar lunga(jo company wala schema hoga uska model hoga)
        profilePhoto:{
            type: String,
            default: "", //default me empty string daal deta hu,kyonki initially aaplog profilephoto nahi bhej rahe ho to isliye
        }
    },
},{timestamps:true}) //jisse aapka timestamp bhi record hota rahe


//ham user model create kiye hai iss userSchema ki help se & isko export kar diye hai [iss userModel se ham user create kar sakte hai iss userModel khand me]
module.exports=mongoose.model('User',userSchema);
