//yaha user ke liye banayenge ye sab register(create),login,logout  [means logic likhenge iss sab ke liye(ki ek registration 
//karane ke ek user ke liye aap kya-kya karte ho)ye sab logic likhna hota hai controller me]
const userModel=require('../models/user_model');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const getDataUri = require("../utils/datauri");
const cloudinary= require("../utils/cloudinary");

const isProduction =
  process.env.NODE_ENV === "production" || Boolean(process.env.RENDER);

const cookieOptions = {
    maxAge: 1 * 24 * 60 * 60 * 1000,
    httpOnly: true,
    sameSite: isProduction ? "none" : "lax",
    secure: isProduction,
};

//user create(register) karane ke liye ye logic hai
module.exports.register=async function(req,res){ //means register route par jaayega to ye function chalega(means user create/register hoga)
    try{
        const {fullname,email,phoneNumber,password,role}=req.body;//jo bhi data req.body(means frontend) se aa raha hai,usko yaha leke aaunga
        if(!fullname || !email || !phoneNumber || !password || !role){//agar inme se koi ek bhi nahi aaya to error print kar do
            return res.status(404).json({//agar koi bhi chiz missing hai,to yahi se return ho jaao,& ye message print kar do
                message:"Something is missing",
                success:false //means hamara sabkuchh nahi aaya to ye code abb nahi chalega 
            });
        }//abb sabse pahle mujhe ye check karna hai,ki jab register karne aa raha hai user,to kahi uss email id se user already exist to nahi karta hai na
        //yaha pe bhi cloudinary import kar lete hai
        const file=req.file;//toh sabse pahle aapko yaha file milegi,file kaise milegi => req.file se aapko file mil jaayegi
        const fileUri=getDataUri(file);//abb file milne ke baad, jab file mil jaayegi toh ham kya karenge const fileUri lenge getDataUri se aapko mil jaayega, & iske andar mai file bhej dunga getDataUri ke andar
        const cloudResponse=await cloudinary.uploader.upload(fileUri.content);//& uske baad yaha pe const cloudResponse aapko milega,& yaha pe await lagao & iske andar mai fileUri.content daal dunga
        const user=await userModel.findOne({email});//agar iss email se already created(registered) hai user
        if(user){//agar user mil jaata hai,iss email se (already registerd user iss email se)
            return res.status(404).json({
                message:'User already exist with this email.',
                success: false
            })
        }
        //agar user nahi hai iss email se regisrered already ,[then jo password jo aa raha hai, usko hash(encrypt) karenge]
        const hashedPassword=await bcrypt.hash(password,10);//iss password ko(jo req.body se aa raha hai) hash kar do iss salt ke basis pe(jiska saltround=>10 hai)
        await userModel.create({//iss userModel ki help se  hamne user create kar liya
            fullname,
            email,
            phoneNumber,
            password: hashedPassword,
            role,
            profile: {//agar mujhe user mil jaayega, uske baad mai profile me jaaunga,& profile ke andar hi profilePhoto hoga,iske andar mai set kar dunga => cloudResponse.secure_url
                profilePhoto: cloudResponse.secure_url, // Database mein photo URL save kar rahe hain
            }
        });
        //jab bhi account create ho jata hai,to ye message print kara do
        return res.status(201).json({
            message:'Account created successfully',
            success:true
        });
    }
    catch(error){//agar phir bhi user ka Account create nahi hua to error print kar do
        console.log(error);
        return res.status(500).json({
            message: "Internal Server Error",
            success: false
        });
    }

}

//user kologin karane ke liye logic hai
module.exports.login=async function(req,res){ //means login route par jaayega to ye function chalega(means user login hoga)
    try{
        const {email,password,role}=req.body;//jo bhi data req.body(means frontend) se aa raha hai,usko yaha leke aaunga ye detail
        //role matlab student hai ya recuriter hai, jo user login kar raha hai wo
        if(!email || !password || !role){//agar inme se koi ek bhi nahi aaya to error print kar do
            return res.status(404).json({//agar koi bhi chiz missing hai,to yahi se return ho jaao,& ye message print kar do
                message:"Something is missing",
                success:false //means hamara sabkuchh nahi aaya to ye code abb nahi chalega 
            });//agar koi bhi chiz missing hoga to mai ye return karunga
        }
        //abhi mai check karunga ki jis email se login kar raha hai user kya wo email database me exist karta hai ya nahi(uss email se user registered/created hai ya nahi=>created hoga tabhi login ho paayega)
        let user=await userModel.findOne({email});//agar iss email se user exist(registered/created milta hai to) karta hai to login kara do
        if(!user){//agar user nahi milta hai, iss email se registered to bol do galat email ya password hai
            return res.status(404).json({
                message:'Incorrect email or password',
                success:false,
            })
        }
        //agar email sahi daala login karte time, uske baad password check karenge ye jo password aa raha hai req.body se & ye jo hashed password(iss user ko create kartye time hash kiya tha) hai wo match karta hai ya nahi
        const isPasswordMatch=await bcrypt.compare(password,user.password);//ye normal password(body.req ka) & iss email se created user ka hash password,match karta hai ya nahi
        if(!isPasswordMatch){//agar password match nahi karta hai to
            return res.status(404).json({
                message:'Incorrect email or password',
                success:false,
            })
           
        }
        //ek aur chiz check kar sakte ho ki jab ye user(iss email se) login karne aa raha hai to usme uska role correct hai ya nahi
         if(role!=user.role){//jaise usne account create kiya tha as a recuriter & login kar raha hai as a student,to wo error aayega(to login nahi hoga)
            return res.status(404).json({
                message:'Account does not exist with current role.',
                success:false,//means login nahi hoga
            })
        };
        //abb mai ek token generate karunga
        const tokenData={
            userId:user._id//iske(token ke) andar sirf user_id rakunga ye aapko database se mil jaayegi[har user ko create karte time uss user ka id banta hai]
        }
        const token=jwt.sign(tokenData,process.env.SECRET_KEY,{expiresIn:'1d'});//mai token generate kar raha hu jwt.sign() se[iss secret key ke basis pe ye user id ko token set kar diya 1din ke liye]
        user={//abb mai iss user ko ye sab chiz bhejunga jab ye login karega ye user
            _id:user._id,//iss user ke andar sabse pahle uski id bhejunga
            fullname:user.fullname,//fullname me uss user ka fullname daal do jo abhi login hua (iss email se)
            email:user.email,
            phoneNumber:user.phoneNumber,
            role:user.role,
            profile:user.profile
        }//itna chiz mai bhejunga (to iss user ko ye sab bhej dunga jab bhi ye login karega)

        //iss token ko cookie set kiye hai (means iss token ko cookie ke liye store karunga) ,200 => kyonki success hua hai login
        return res.status(200).cookie("token",token,cookieOptions).json({
            message: `welcome back ${user.fullname}`,
            user,
            success: true
             //login ho gaya
        })
    }
    catch(error){//agar koi error aa jata hai login karte time to uss error ko print kar do
        console.log(error);
        return res.status(500).json({
            message: "Internal Server Error",
            success: false
        });
    }
}
// 1 sec=1000mlsec

//{maxAge:1*24*60*60*1000, httpsOnly:true, sameSite:'strict'} => security purpose ke liye

//yaha logout ke liye bhi function(logic) likh dete hai
module.exports.logout=async function(req,res){ //logout karne ke liye cookie ko empty string set karna hota hai
    try{//apne pass jo token tha usko empty kar diya [masAge:0 => means usko turant expire kar dunga uss cookie ko,logout karne ke liye]
        return res.status(200).cookie("token","",{
            maxAge: 0,
            httpOnly: true,
            sameSite: isProduction ? "none" : "lax",
            secure: isProduction,
            }).json({
            message:'Logged out successfully',
            success:true
        });
    }
    catch(error){//agar logout nahi hua to error print kar do
        console.log(error);
        return res.status(500).json({
            message: "Internal Server Error",
            success: false
        });
    }
}

module.exports.getUserProfile = async function(req, res) {
    try {
        const userId = req.id; // isAuthenticated middleware se milta hai
        let user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).json({
                message: "User not found.",
                success: false
            });
        }
        return res.status(200).json({
            user,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal Server Error",
            success: false
        });
    }
};

//yaha profile update karne ke liye logic(function) likhte hai
module.exports.updateProfile=async function(req,res){
    try{
        const {fullname,email,phoneNumber,bio,skills}=req.body;//aapko ye sab data milega req.body se
        const file=req.file;//yaha aapko file bhi milegi
        //cloudinary aayega idhar(resume update karane ke liye)
        let cloudResponse = null;
        if (file){
            const fileUri=getDataUri(file);//getDataUri() function ko call kar lenge yaha pe & iske andar wo file bhej dunga  [matlab ye function hai isko mai call kar raha hu & yaha pe kuchh argument bhej raha hu e.g. file]
            cloudResponse=await cloudinary.uploader.upload(fileUri.content, { //yaha pe ek cloudResponse aayega cloudinary se(& iske andar mere pass content milegi)  [iske andar jo bhi fileUri hai wo daal dena hai, uploader.upload ke andar]
                resource_type: "raw",
                access_mode: "public",
            });
        }
        
        //iske baad apna jo skills hoga wo ek string format me hoga, to usko array me convert karna hoga

        //& jo bhi file milegi(req.file se) usko mai yaha par setup karunga [cloudinary aayega idhar]
        let skillsArray;
        if(skills){//agar skill ata hai update hone ke liye to(ye naya skill)
            skillsArray=skills.split(",");//isko(skill array ko) split kar dunga , se (skill ke andar ke item ko jab array me convert karenge tab)
        }
        const userId=req.id;//abb update profle karne aayega to authenticated hona chahiye(matlab login hoga tabhi profile update kar paayega)
        //to uss case me mai userId ko bhi leke aaunga(req.id se)
        let user=await userModel.findById(userId);//agar iss user_id se realated user hai tabhi profile update kar paaoge
        if(!user){//agar user nahi hai iss user_id se(to profile update nahi kar paayega)
            return res.status(404).json({
                message:'User not found.',
                success:false
            })
        }
        //updating data  [means abb update kar sakte user ke in data ko]
        if(fullname) user.fullname=fullname;
        //agar email aata hai update karne ke liye to user naya jo banega update hone ke baad usme ye naya email daal do
        if (email && email !== user.email) {
            const existingUser = await userModel.findOne({ email });
            if (existingUser) {
                return res.status(400).json({
                    message: "Email already exists",
                    success: false
                });
            }
            user.email = email;
        }
        if(phoneNumber) user.phoneNumber=phoneNumber;//uss user ka phoneNumber(jiska ye user_id hai,jisse ham update karna chah rahe hai),usme ye phoneNumber daal do
        if(bio)user.profile.bio=bio;
        if(skills)user.profile.skills=skillsArray;//uss user ke skills me ye saare skills daal do(jo array ke andar saare skills ke items hai ubko)
        //resume comes here later:   [jab bhi tum update karne jaaoge toh yaha pe ek check lagaoge,jaha pr resume aayega]
        if(cloudResponse && file){//agar cloudResponse exist karta hai toh, (uss case me mere ko kya karna hai, user.profile & .resume uska,usme kya karna hai cloudResponse.secure_url ye daal dena hai)
            user.profile.resume=cloudResponse.secure_url; //save the cloudinary url [matlab resume ka url or jo live link hoga wo yaha set ho jaayega resume ke andar]
            //& yaha pe original file name bhi rakhna hai mujhe (uss resume ka)  [ye kaha se milega tumko,file ke andar .originalname]
            user.profile.resumeOriginalName = file.originalname; //Save the original file name
        }

        await user.save();

         user={//abb mai ye naya user yaha banaunga(profile update hone ke baad ka user)
            _id:user._id,//iss user ke andar sabse pahle uski id bhejunga
            fullname:user.fullname,//fullname me uss user ka fullname daal do jo abhi login hua (iss email se)
            email:user.email,
            phoneNumber:user.phoneNumber,
            role:user.role,
            profile:user.profile
        }//itna chiz mai bhejunga (to iss user ko ye sab bhej dunga jab bhi profile update hoga)

        return res.status(200).json({
            message:'Profile updated successfully',
            user,//yaha user bhi return kara dunga(jo update profile ke baad bana user hai usko)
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