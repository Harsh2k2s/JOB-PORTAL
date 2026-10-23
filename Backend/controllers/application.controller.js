const applicationModel = require('../models/application_model');//iss companyModel ke basis pe hamlog company create karenge
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const jobModel = require('../models/job_model');


module.exports.applyJob=async function(req,res){//sabse pahle account create karunga user ka jo iss job ko apply karega(abhi jo job create kar rahe hai isko)
    try{
        const userId=req.id;//req.id (Authenticated User ki ID) Yeh logged-in user ki unique database ID hoti hai.
        const jobId=req.params.id;// const {id:jobId}=req.params; => Yeh kya hai: Yeh dynamic URL me bheji gayi ID hoti hai.[Kahan se aati hai: Yeh URL Route Path se aati hai. Jaise agar aapka route definition hai: /api/v1/job/get/:id aur aap Postman se call karte hain http://localhost:8000/api/v1/job/get/65abcd1234ef, toh yahan 65abcd1234ef ki value req.params.id me milti ha]
        if(!jobId){//iss job ko apply karo (pahle iss job ko dhundho iski jobId ke through),fir uss job ko apply karo
            res.status(400).json({
                message:'Job id is required.',
                success:false
            })
        }
        //apply karne se pahle ye check karunga ki,(iss job par user already apply kar chuka hai ya nahi)
        const existingApplication=await applicationModel.findOne({job:jobId,applicant:userId});//agar dono match hoga to aapko ek existing application mil jaayega
        if(existingApplication){//agar ye exist karta hai to
            res.status(400).json({
                message:'You have already applied for this jobs',
                success:false
            });
        }
        //check if the job exist or not [to apply for job]
        const job=await jobModel.findById(jobId);//pahle job ko dhundho uske job id se (iss jobModel khand me)
        if(!job){//agar job nahi mila iss job id se to
            return res.status(404).json({
                message:'Job not found',
                success:false
            })
        }
        //create a new application  (agar job exist karta hai to)   [matlab itna sab hone ke baad user apply kar paayega iss job ke liye(by jobId)]
        const newApplication=await applicationModel.create({
            job:jobId,
            applicant:userId //jo apply karega uski id(applicantId daalni hai yaha par)   
        })
        job.applications.push(newApplication._id);
        await job.save();
        return res.status(201).json({
            message:'Job applied successfully.',
            success:true
        })
    }
    catch(error){
        console.log(error);
    }
}//job apply karne ke liye logic hai ye

//apply job karne ke baad, jitne bhi apne pass applied jobs hai unko get karna hai
module.exports.getAppliedJobs=async function(req,res){
    try{
        const userId=req.id;//req.id se aapko uski userId mil jaayegi
        const application=await applicationModel.find({applicant:userId}).sort({createdAt:-1}).populate({//mai wo saare user(applicant) find kar raha hu jo iss job ko apply kiye hai
            path:'job',
            options:{sort:{createdAt:-1}},//ye jo jobs aayengi wo sorted order me hogi
            populate:{
                path:'company',
                options:{sort:{createdAt:-1}}
            }
        });
        if(!application){//agar application nahi milta hai(ya koi bhi user apply nahi kiya hai)
            return res.status(404).json({
                message:'No Application',
                success:false
            })
        }
        return res.status(200).json({
            application,
            success:true
        })
        //mere pass wo sari jobs aa jaayengi jin jobs ko maine apply kiya hai (by this userId/applicantId)
    }
    catch(error){
        console.log(error);
    }
}//jitne bhi job apply kiya tha wo yaha mil jaayega

//admin dekhega kitne user(applicant) ne apply kiya hai
//getApplicant isliye kyonki admin jo hoga,wo check karega ki maine ye job post ki thi,abb dekhta hu iss wale job pe kitne user/student ne apply kiya hai
module.exports.getApplicants=async function(req,res){
    try{
        const jobId=req.params.id;//ye jobId hai [pahle mai iss job ko dhundhunga(jobId se),fir check karunga ki iss job ko kitne user ne apply kiye hai]
        const job=await jobModel.findById(jobId).populate({//yaha pe mere ko job mil jaayegi
            path:'applications',//pahli baar populate karunga to mere ko application ka sara information mila [applications ke andar se isse populate karunga]
            //iss job ki application
            options:{sort:{createdAt:-1}},
            populate:{//abb maine dekha iss applications ke andar applicant bhi tha to isko bhi mujhe populate karna tha(means applicant ki puri information aa jaayegi)
                path:'applicant'//applicant ko mai populate karunga
            }
        })
        if(!job){//agar job nahi mila to
            return res.status(404).json({
                message:'Job not found.',
                success:false
            })
        }
        //agar job hai
        return res.status(200).json({
            job, //to job ko return kara dunga
            success:true
        })
    }
    catch(error){
        console.log(error);
    }
}

//abb mujhe update status ka logic banana hai (ki wo rejected hua hai ya fir selected hua hai)
module.exports.updateStatus=async function(req,res){//job ki status kya hai(iss applocation ki) => accepted/rejected
    try{
        const {status}=req.body;//ye mere pass status aa jaayenge req.body se
        //or status mil jaayega,to sabse pahle mai ye karunga ki applicationId leke aaunga
        const applicationId=req.params.id;//ye isliye kar raha hu ki jab aaplog update karoge application, applicant ka to wo ek application ka data update hoga
        //kon si application ki status update hogi[agar 10 user ne job apply kiya hai to 10 application hoga,to kon se application ka status update karna hai,wo application]
        if(!status){
            return res.status(400).json({
                message:'status is required.',
                success:false
            })
        }
        //find the application by applicantion id
        const application=await applicationModel.findOne({_id:applicationId});
        if(!application){//agar application nahi milta hai to
            return res.status(404).json({
                message:'Application not found',
                success:false
            })
        }
        //update the status (of application)
        application.status=status.toLowerCase();
        await application.save();//application update hone ke baad save kar lenge

        return res.status(200).json({
            message:'Status updated successfully.',
            success:true
        })
    }
    catch(error){
        console.log(error);
    }
}

//abb mai iss application logic ke liye routes bana lunga