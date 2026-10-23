//isme ham application model banayenge
const mongoose=require('mongoose');
const applicationSchema=mongoose.Schema({
    job:{//jo applicants hoga usko pata hona chahiye,ki kon se company me apply kiya,or kisne kiya
        type: mongoose.Schema.Types.ObjectId,//yaha company ki information hogi
        ref: 'Job', //yaha pe mai application or job ke bich me relation generate kar raha hu
        required: true
    },//kon sa job apply kar raha hai (iss application me)
    applicant: { //yaha hamko applicant bhi chahiye
        type: mongoose.Schema.Types.ObjectId,//yaha user ka information hoga(ki kon sa user applicant hai iss job ke liye)
        ref: 'User', //iss baar applicant user hoga [jo user apply karega,wahi user apna applicant hoga]
        required: true
    },//kon apply kar raha hai user(applicant)
    status:{//status means, ki wo accepted hua ya rejected(wo applicant)
        type: String,
        enum:['pending', 'accepted', 'rejected'],//yaha pe options hai, isliye enum use kar raha hu (ki wo applicant iss application ke liye accept hua ya reject)
        default: 'pending'
    }//ye 3 tarike ka status hoga applicant ka(ki usne apply kiya to reject hua ya accept hua uska application)
},{timestamps:true})

//hamne ek application model banaya hai iss applicationSchema ki help se
module.exports=mongoose.model('Application',applicationSchema);