const express=require('express');
const { register, login,logout, updateProfile,getUserProfile } = require('../controllers/user.controller');
const isAuthenticated = require('../middlewares/isAuthenticated');
const router = express.Router(); //hamme Router milta hai express ke andar se
const { singleUpload } = require('../middlewares/multer');



//yaha ham apna routes banayenge (ki iss route pe jaayega to kya hoga,kon sa function chalega,iss route pe)

//yaha ham register(create) route bana rahe hai [means register route pe jaayega to register wala function chalega(means user register/create ho jaayega)]
router.post('/register',singleUpload,register);// Add singleUpload middleware here so multer populates req.body and req.file [If the route where you are registering or updating the user is receiving a form-data payload (like a profile picture), you must pass singleUpload into that specific route]

//abb hamlog login route create kar rahe hai (means iss '/login' route par jaayenge to user login ho jaayega) 
router.post('/login',login);

router.get('/logout', logout); // Logout route

// Page refresh par user profile fetch karne ke liye route
router.route("/getprofile").get(isAuthenticated, getUserProfile);

//abb hamlog profile update route create kar rahe hai (means iss '/profile/update' route par jaayenge to user ka profile update ho jaayega) 
router.post('/profile/update',isAuthenticated,singleUpload,updateProfile); //kewal login wala(means authenticated wala) user hi profile update kar paayega(profile update karne jaayega to)
//to iske liye mai ek middleware banaunga(isAuthenticated)

//isAuthenticated: Pehle check karega ki user logged-in hai ya nahi.
//singleUpload: Agar logged-in hai, toh incoming form data aur file ko parse karke req.body aur req.file mein set karega.
//updateProfile: Sab kuch ready hone ke baad aapka controller chalega jo database mein data update karega.

module.exports = router;//ab mai apne routes ko export bhi kar dunga [abb iss router index.js me bhejna hai]



//middleware => middleware req aur res ke bich me kaam karta hai, jab tum idhar se req daaloge to sabse pahle middleware hi 
//check hota hai,agar middleware sabkuchh pass kar deta hai(jaise railway crossing par aapko wait karna hota hai,jabtak train na pass ho jaaye,uske baad aapko jaane diya jata hai)
//to sabse pahle aapka req aayega,middleware check karega ki chize proper tarike se thik hai ki nahi thik hai,aur agar thik hoga
//to fir aapko next controller me(updateProfile me) bhej dega