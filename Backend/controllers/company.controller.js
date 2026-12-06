//isme company se related logic(function) hongi        [user.controller => me user se related sari logic(function) thi]

//yaha user ke liye banayenge ye sab register(create),login,logout  [means logic likhenge iss sab ke liye(ki ek registration 
//karane ke ek user ke liye aap kya-kya karte ho)ye sab logic likhna hota hai controller me]
const companyModel=require('../models/company_model');//iss companyModel ke basis pe hamlog company create karenge
const getDataUri = require("../utils/datauri");
const cloudinary= require("../utils/cloudinary");

//register company isliye kara raha hu,ki jab aaplog job create(post) karne jaa rahe ho to aapko company daalni hogi na(ki kon si company me job posting ho rahi hai)
module.exports.registerCompany=async function(req,res){//company create(register) karane ke liye ye logic hai
    try{
        const {companyName}=req.body;//yaha aapko companyName milegi req.body se(means frontend or postman se) 
        if(!companyName){//agar koi user empty bhej raha hai(means companyName nahi bhej raha hai)
            return res.status(400).json({
                message:'Company name is required',
                success:false
            });
        }
        let company=await companyModel.findOne({
            name:companyName,
            userId: req.id
        });//ham company model me iss company ko find karenge uss company ke naam se ki company registered/created hai ya nahi
        if(company){//agar ye company already created hai, to fir se iss company ko fir se create nahi karni hai
            return res.status(400).json({
                message:'You can not register same company',
                success:false
            })   
        }//agar already company created nahi hai,to ham company create kar sakte hai  
        company=await companyModel.create({
                name:companyName, //jo company ka naam hoga
                userId:req.id,//ki ye company kis user ne create kiya hai(kon create kar raha ha,ye authentication se mil jaayega user ki id)
        });
        return res.status(201).json({//agar user create(registered) ho gaya to uska status(201) hota hai
            message:'Company registered successfully.',
            company,//yaha par wo company return kar dunga(means iss company ko create hone ke baad print kar dunga)
            success:true
        })
    }
    catch(error){//agar phir bhi company ka account create(register) nahi hua to error print kar do
        console.log(error);
        return res.status(500).json({
            message: "Internal Server Error",
            success: false
        });
    }
}

//company ko get bhi karna hoga
module.exports.getCompany=async function(req,res){
    try{//jo bhi user loggedin hai uski userId hai
        const userId=req.id;//user ki id leke aaunga req.id se (ki kon sa user iss company ko create kar raha hai,uss user ka id)
        //jo loggedin user hoga ussiki company chahiye na
        const companies=await companyModel.find({userId});//yaha pe sari companies aa jaayengi(jab bhi mai find karunga to)
        // [ye userId se isliye mai company find kar raha hu,kyonki yaha pe jo logged in user hoga to usne jo-jo companies
        // create hogi wahi companies chahiye na]
        if(companies.length === 0){
            return res.status(404).json({
                message:'Companies not found',
                success:false
            })
        }
        return res.status(200).json({
            companies,//jo loggedin user hoga uski sari companies(created companies) aa jaayengi(uss user ki id ke duara)
            success:true
        })
    }//ye to ho gaya sari company return ho rahi hai, uss user ki(jo loggedin user hai,uski id ke through find kar rahe hai sari companies)
    catch(error){
        console.log(error);
        return res.status(500).json({
            message: "Internal Server Error",
            success: false
        });
    }
}

//get company by Id: =>  [mujhe iss user ki, wo specific company chahiye by companyId]
module.exports.getCompanyById=async function(req,res){
    try{
        const companyId=req.params.id;//params se recieve karunga uss company ki id[]
        const company=await companyModel.findOne({
            _id: companyId,   //companyId ke through uss company ko dhundhenge
        });
        if(!company){
            return res.status(404).json({
                message:'Companies not found',
                success:false
            })
        }
        //agar company mil jaati hai, to
        return res.status(200).json({
            company, //company return karunga
            success:true
        })
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            message: "Internal Server Error",
            success: false
        });
    }
}

//agar company ko update karwana hai to
module.exports.updateCompany=async function(req,res){
    try{
        //hamko yaha pe wo sara data chahiye jo update hone wala hai 
        //means company ka updated name kya aayega req.body se, new updated description ,website,location
       const {name,description,website,location}=req.body;//means company ka updated name kya aayega req.body se, new updated description ,website,location
        const file=req.file;//aapko file bhi mil rahi hogi, uski logo wagairah update karna[jo file frontend se aayegi update ke liye]
        const updatedData={name,description,website,location};
        //idhar cloudinary aayega (logo file lane ke liye)
        //update(company setup) hone ke baad company me ye sab dikhega
        if (file) {
            const fileUri= getDataUri(file);//abb yaha pe mai fileUri generate karunga [toh const fileUri equal to getDataUri() & iske andar jo file aa raha hai usko daal dunga yaha se]
            //ye file chali aayegi iske andar
            const cloudResponse=await cloudinary.uploader.upload(fileUri.content);//abb yaha pe cloude response milega aapko 
            //[cloudResponse equal to await & yaha pe cloudinary ko leke aao toh cloudinary.uploader.upload() & iske andar mere ko jo fileUri
            //milegi fileUri. & uska content ye yaha mai daal dunga]
            //toh yaha se apna file upload(chala jaayega) ho jaayega(logo file) yaha cloudinary pe

            //& file upload(chale jane ke baad) hone ke baad mai kya karunga yaha pe,ek logo naam ka variable banaunga & uske andar 
            const logo=cloudResponse.secure_url;//jo cloudResponse hoga uska jo secure_url hoga (iske andar se aapko ek url mil jaayega jo ki logo ka url hoga)
            updatedData.logo=logo;//update(company setup) hone ke baad company me ye sab dikhega
        }
        
        const company=await companyModel.findOneAndUpdate(//ek baar company dhundh lunga uski id se(jis company ko update karna hai),fir usse update kar dunga iss updatedData se
            {
                _id: req.params.id,
                userId: req.id
            },
            updatedData,
            {
                new: true,
                runValidators: true
            }
        );
        if(!company){//agar kuchh error/undefined aa gaya update hone me(kuchh data nahi mila)
            return res.status(404).json({
                message:'Company not found',
                success:false
            })
        }
        //agar company milta hai(means updated company agar milta hai, to usko print kara do)
        return res.status(200).json({
            message:'Company information updated.',
            company,//updated company
            success:true
        })
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            message: "Internal Server Error",
            success: false
        });
    }
}