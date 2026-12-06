const express=require('express');
const isAuthenticated = require('../middlewares/isAuthenticated');
const { registerCompany, getCompany, getCompanyById, updateCompany } = require('../controllers/company.controller.js');
const router = express.Router(); //hamme Router milta hai express ke andar se
const { singleUpload } = require('../middlewares/multer');
//jab bhi tum update kar rahe ho(jis bhi chiz me tum file ko receive kar rahe ho toh uss case me aapoko multer use karna parega,toh yaha pe
//mai singleUpload ko use karunga[or iss singleUpload ko multer se leke aayenge])


//yaha ham apna routes banayenge (ki iss route pe jaayega to kya hoga,kon sa function chalega,iss route pe)

//yaha ham register(create) route bana rahe hai [means register route pe jaayega to register wala function chalega(means company register/create ho jaayega)]
router.post('/register',isAuthenticated,registerCompany);//agar user authenticated hai,tabhi company create kar sakta hai[jo bhi user loggedin hai, uski sari company aa jaayegi]

//abb hamlog login route create kar rahe hai (means iss '/login' route par jaayenge to company login ho jaayega) 
router.get('/get',isAuthenticated,getCompany);//ye sab tabh milega jab company authenticated hoga(means company logged in hoga)

router.get('/get/:id',isAuthenticated, getCompanyById); // Logout route

//abb hamlog profile update route create kar rahe hai (means iss '/profile/update' route par jaayenge to company ka profile update ho jaayega) 
router.put('/update/:id',isAuthenticated,singleUpload,updateCompany); //kewal login wala(means authenticated wala) company hi profile update kar paayega(profile update karne jaayega to)
//to iske liye mai ek middleware banaunga(isAuthenticated)

module.exports = router;//ab mai apne routes ko export bhi kar dunga [abb iss router index.js me bhejna hai]



