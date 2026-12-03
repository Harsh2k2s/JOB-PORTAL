//yaha mai ek job model(schema) banaunga [apne database me]
const mongoose=require('mongoose');
require('./company_model');
const jobSchema=mongoose.Schema({//  [mongoose.Schema(),se ham schema banate hai]
    title:{//yaha title aayega, ki job ka title kya hoga
        type: String,
        required: true
    },
    description:{//yaha descriptione aayega, ki job ka description kya hoga
        type: String,
        required: true
    },
    requirements:[{//yaha requirements aa jayegi, ki iss job ke liye requirements kya-kya honi chahiye [ye requirrements array[] hi hoga=>bcoz requirements me aapka basically skills hi aayega]
        type: String,
        required:true
    }],
    salary:{// iss job kitni salary kya hogi
        type: Number,
        required: true
    },
    experienceLevel:{
        type:Number, //kitne saal ka experience chahiye iss job ke liye
        required:true
    },
    location:{ //uske baad yaha pe aapka location aayega(ki job kon se location pe hai)
        type: String,
        required: true
    },
    jobType:{ // & yaha pe job type aane wala hai(ki job ki type kya hai)
        type: String,
        required: true
    },
    position:{//No. of position(means ki number of openings kitni hai, iss job me)
        type: Number,
        required: true
    },
    company:{//uske baad company ka ek relation hoga (job or company ke bich me kya relation hai)
        type:mongoose.Schema.Types.ObjectId,
        ref: 'Company', //ye objectId de rahe hai company model me se(company model ka reference de rahe hai)
        required: true
    },
    created_by:{//iss job ko kon create kar raha hai
        type:mongoose.Schema.Types.ObjectId,
        ref: 'User', //[kyonki jo job create karega,wo ek aadmi(user=>jo Admin hoga wo job create kar raha hoga) hi hoga]ye objectId de rahe hai company model me se(company model ka reference de rahe hai)
        required: true
    },
    applications:[//ek application bhi aayega, jab ham applications table(model or schema) banayenge
        {
            type:mongoose.Schema.Types.ObjectId,//ye objectId de rahe hai Application model me se(Application model ka reference de rahe hai)
            ref: 'Application'
            //isko required: true => nahi karenge, kyonki job create karte time ye require nahi hoga,jab apply karenge tab require hoga ye application
        }
    ]//isme jitni sari user apply karega wo ek application create hoga,uss application ki id ko yaha rakhunga
},{timestamps:true});  //ye job ki schema hai (isse abb job model create karenge)

module.exports=mongoose.model('Job',jobSchema);//iss job model ko create kiye hai,iss jobSchema ki help se & isko export kar diya