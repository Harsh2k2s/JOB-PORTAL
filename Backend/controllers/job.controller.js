//yaha mai job wala logic likhunga(jo job ham post karne wale hai)
const mongoose = require('mongoose');
const jobModel=require('../models/job_model.js');//iss companyModel ke basis pe hamlog company create karenge
const companyModel = require('../models/company_model.js');


module.exports.PostJob=async function(req,res){//admin  post karega job
    try{
        const {title,description,requirements,salary,location,jobType,experience,position,companyId}=req.body;
        const userId=req.id;//yaha pe ye bhi dena hai na ki kon sa user job ko post kar raha hai(uss user ki id frontend se denge)
        if(!title || !description || !requirements || !salary || !location || !jobType || !experience || !position || !companyId){
            return res.status(400).json({
                message:'Something is missing',
                success:false
            })     
        }
        // Validate company ID
        if (!mongoose.Types.ObjectId.isValid(companyId)) {
            return res.status(400).json({
                message: "Invalid company ID",
                success: false
            });
        }

        // Company ownership check
        const company = await companyModel.findOne({
            _id: companyId,
            userId: userId
        });

        if (!company) {
            return res.status(403).json({
                message: "You cannot post a job for this company",
                success: false
            });
        }

        if (typeof requirements !== "string" && !Array.isArray(requirements)) {
            return res.status(400).json({
                message: "Requirements must be a string or array",
                success: false
            });
        }

        const formattedRequirements = (
            Array.isArray(requirements)
                ? requirements
                : requirements.split(",")
            )
            .map(item => String(item).trim())
            .filter(Boolean);

        if (formattedRequirements.length === 0) {
            return res.status(400).json({
                message: "At least one requirement is required",
                success: false
            });
        }

        // Ab job create hoga
        const job=await jobModel.create({
            title,
            description,
            requirements: formattedRequirements,   //jo aapka requirments aa raha hai,wo to string hoga,usko split kar denge , se
            salary: salary,
            location,
            jobType,
            experienceLevel: experience,
            position, //kitni position available hai iss job ke liye
            company: companyId,//jab bhi tum job post karoge to isme company ki id hai[kon si company me job create kar rahe ho]
            created_by: userId // ki ye job kiss user ne create kiya hai
        });
        return res.status(201).json({
            message:'New job created successfully.',
            job, //yaha iss job ko bhi return kar dunga(jo job create kiye hai)
            success:true
        })
    }
    catch(error){
        console.error("PostJob Error:", error);
        return res.status(500).json({
            message: "Internal Server Error",
            success: false
        });
    }
}//ye to job creation tha (admin job post karega)

//abb mai get all job ke liye logic likhunga
module.exports.getAllJobs=async function(req,res){ //student ke liye jobs
    try{//getAllJobs me mujhe filtering bhi add karna hai
        const keyword=req.query.keyword || "";     //filter me kya hota hai:  keyword(filter aa raha hoga)  [api?keyword="frontend developer"]
        const query={                   //to ye value "frontend developer" mai idhar get karuga or iske hisab se filter karunga(job ko)
            $or:[                        //or ye(filtering wala part) aapko query se access karna hota hai
                {title:{$regex:keyword, $options:"i"}},
                {description:{$regex:keyword, $options:"i"}},//"i" ka matlab chahe wo small char ho ya capital letter ho,wo case sensitive hota hai
            ]//title or description se mujhe find karna hai(job ko=> frontend se related sare job ko/backend se related sare job ko)
        };//abb maine query bana liya
        const jobs=await jobModel.find(query).populate({//abb mai find karunga (un sare jobs ko iss query se related(like backend se related sare job dikhao))
            path:"company"//ek to path pass karna hota hao object ke andar(mere ko companyModel me jana hai)
        }).sort({createdAt:-1});//mujhe company ka id nahi,company ka pura information chahiye(isliye populate use kar rahe hai)
        //or jab ye query isme de dunga, tab check karunga ki kya iss query se related jobs hai kya jobModel(khand) me
        if(jobs.length === 0){
            return res.status(404).json({
                message:'Jobs not found',
                success:false
            })
        }
        //agar is query se related jobs hai (iss jobModel khand me),to un jobs ko print kara do
        return res.status(200).json({
            jobs,//yaha jobs ko mai return kar dunga[jiss job ki query me request aayegi]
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

//abb mujhko job find karni id se (iss jobid ki help se iss job ko dhundho)
module.exports.getJobById=async function(req,res){//student ke liye jobs
    try{
        const jobId=req.params.id;//sabse pahle uss job ki id leni hai,job ki id kaha se milegi req.params.id se(means frontend me id bhejenge wo id)
        const job=await jobModel.findById(jobId).populate({ //iss jobId se iss job(application) ko dhundhunga [Ab job/application(iss jobId)
            // ke saath hi application ke andar applicant ki details(id) bhi milegi, populate karne se.]
            //populate ek method hai,toh iske andar object pass karenge
            path:"applications" //object me ek toh path dena hota hai,ki kon se path ko tum populate karna chahte ho(toh path apna kon sa hoga:applications),kuonki applications ke andar applicant chahiye(ki kis-kis user/applicant ne iss job/application ko apply kiya hai)

        });
        if(!job){//agar job nahi milti hai to
            return res.status(404).json({
                message:'Jobs not found',
                success:false
            })
        }
        return res.status(200).json({
            job,  //agar job mil jaayega is job id se to uss job ko return kar dunga(means jobid se related kon sa job hai)
            success:true
        });
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            message: "Internal Server Error",
            success: false
        });
    }
}//ye jobs ho gaya student ke liye

//abb mere ko wo wali job chahiye (mere ko admin ke liye job chahiye,ye bhi hoga na ki admin kon-kon sa job create kiya hai,)
module.exports.getAdminJobs=async function(req,res){ //admin kitne job create kiya hai abhi tak
    try{
        const adminId=req.id;//admin ki id leke aaunga,frontend se req.id ke through
        const jobs=await jobModel.find({created_by:adminId}).populate({//to jo bhi loggedin admin(recruiter) hoga,uske duara created jobs yaha aa jaayega uske id(adminId) ke through
            path:'company',
            createdAt:-1
        });//iss(getAdminJobs ye job hai) ke andar iss company_id ko populate karke iska sara data nikal sakte hai(toh path kya hoga copmpany)
        if(jobs.length === 0){//agar iss adminId ke duara koi job created nahi hua,to koi job nahi milega
             return res.status(404).json({
                message:'Jobs not found',
                success:false
             })
        }
        return res.status(200).json({//agar jobs mil jaayega,uss admin(recruiter) ke adminId ke through,uss admin ke duara created jobs
            jobs, //to yaha unn jobs ko return kar dunga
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
//or in sab ka route bhi provide kara dete hai