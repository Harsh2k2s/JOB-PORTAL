//JOB PORATL

//yaha par apna server create karunga
const dotenv=require('dotenv');//Database ka password (MONGO_URI), secret keys, aur API credentials ko direct code/GitHub par push hone se bachane ke liye unhe .env file me alag rakha jata hai.[Local machine aur Production server par alag-alag settings (jaise PORT, Database URL) ko bina code badle chalane ke liye]
dotenv.config({});//iske andar empty object[Ye line aapki root directory me bane .env file ko read karti hai aur usme likhi saari values (jaise MONGO_URI) ko process.env object me load kar deti hai.]
//Is line ko run karne ke baad hi aap poore code me process.env.MONGO_URI ya process.env.PORT use karke values ko access kar paate hain.[{} (empty object) ka matlab hai ki aap default settings use kar rahe hain (yaani .env file same folder/root me hi majood hai).]
const express = require('express');//hame express ki jarurat hai to express ko import kar lenge(server create karne ke liye)
const app = express();
const cookieParser=require('cookie-parser');
const cors=require("cors");
const connectDB=require('./utils/db.js')//database connect ho gaya
const userRouter=require('./routes/user_route.js')
const companyRouter=require('./routes/company_route.js')
const jobRouter=require('./routes/job_route.js')
const applicationRouter=require('./routes/application_route.js')

//middleware
// Middleware to parse JSON and urlencoded data
app.use(express.json());//jab request bhejenge to apna jo data hai wo json format me hoga(ham json pass karne wale hai)[Agar client JSON format mein data bhejta hai, to Express us JSON data ko read karke req.body mein available kar dega.]
app.use(express.urlencoded({ extended: true }));//HTML form se aane wale data ko read karke req.body mein available karna.

app.use(cookieParser());


const normalizedClientUrl = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.replace(/\/$/, '')
  : null;

const allowedOrigins = [
  'http://localhost:5173',
  'https://job-portal-eight-kohl.vercel.app',
  normalizedClientUrl,
].filter(Boolean);

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(null, false);
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

app.use(cors(corsOptions));//uske baad hamne cors jo laaya tha uske andar corsOptions daal denge

app.use((req, res, next) => {
  if (req.method === 'OPTIONS') {
    cors(corsOptions)(req, res, (err) => {
      if (err) return next(err);
      return res.sendStatus(204);
    });
  } else {
    next();
  }
});

app.get('/home',function(req,res){ //ye mera basic sa API hai (yaha hamne '/home' route banaya)
    return res.status(200).json({
        message:"I am coming from backend",
        success:true
    })
})


const PORT=process.env.PORT || 3000;//yaha port bana liya

//yaha par sari api's aayenge [to isko mai connect karunga means add karunga]
app.use('/api/v1/user',userRouter);
app.use('/api/v1/company',companyRouter);
app.use('/api/v1/job',jobRouter);
app.use('/api/v1/application',applicationRouter);
/*
"http://localhost:8000/api/v1/user/register";//apna api kuchh iss tarike se banega yaha tak["http://localhost:8000"]
"http://localhost:8000/api/v1/user/login";//ye hamari dusri api ho gayi(login karne wali)
"http://localhost:8000/api/v1/user/profile/update";//ye hamara 3rd api ho gayi(profile update karne wali)
*/

//[app.listen() -> kya kar raha hai, check kar raha hai ki port:3000 par server active hai]
//app.listen(3000);// [3000->port(adress) hai]->iska(server ka) maine room number decide kiya hai
//ki ye jo server banega wo iss room no. pae aapko milega
app.listen(PORT,()=>{//yaha 2 parameters pass karne hote hai (port number & callback function)
    //iss caallback ke andar simple messag econsole karwayenge[Server running at port ${PORT}]
    connectDB();//connectDB ko yaha par call kar sakte ho [ki database connect hua ki nahi]
    console.log(`Server running at port ${PORT}`);//template lateral ke form me
});
//to jaise hi server run karega ye message show hoga terminal par=>[listening on port 3000]
//matlab hame pata chal gaya server hamara live hai




//Middleware request को process/check करके उसे आगे route/controller तक पहुँचाने वाला function है।

//