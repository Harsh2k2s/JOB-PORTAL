//agar user Authenticated hoga(means login hoga tabhi) profile update kar paayega(means tabhi updateProfile wala function chalega)
const jwt=require('jsonwebtoken');

//ye ho gaya apna middleware(isAuthenticated)
const isAuthenticated=async function(req,res,next){//means agar ye user authenticated hoga to next(means updateProfile function) chala do
    try{
        const token=req.cookies.token;//hamne jo cookies me token set kiya tha,wo token nikal lenge ham(means login karte time jo token set hua tha cookie me)
        if(!token){//agar token exist nahi karta hai,to (means user authenticated nahi hai,to profile update nahi hoga means next nahi chalega)
            return res.status(401).json({
                message:'User is not authenticated',
                success:false
            })
        }
        //agar token exist karta hai to mai isse decode karunga(iss token ko ki,ye user kon hai,jiska ye token hai jo req ke sath aaya hai)
        const decode=jwt.verify(token,process.env.SECRET_KEY);//iss secret key ke basis pe iss token ko decode karke pata karo ye kon hai
        if(!decode || !decode.userId){//agar decode nahi ho pata hai,to error return kara do
            return res.status(401).json({
                message:'Invalid token',
                success:false,
            });
        }
        //agar uske baad decode ho jaati hai(token),to uske baad aapko usme kuchh information milti hai[means ham cookie set 
        //karte time token me jo user_id set kiye the token me wo user_id milegi iss token ko decode karne ke baad]
        req.id=decode.userId;
        next();//agar ye chize proper chalti hai(means user authenticated hai to)=> next me updateProfile function chala do
    }
    catch(error){
        console.error("JWT verification error:", error.name, error.message);
        return res.status(401).json({
            message: "Invalid or expired token",
            success: false
        });
    }
}

module.exports=isAuthenticated;
