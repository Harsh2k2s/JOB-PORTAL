const express=require('express');
const isAuthenticated = require('../middlewares/isAuthenticated');
const { PostJob, getAllJobs, getAdminJobs, getJobById } = require('../controllers/job.controller');
const { getCompanyById } = require('../controllers/company.controller');
const router = express.Router(); //hamme Router milta hai express ke andar se


//kewal authenticated(loggedin) user/admin hi job create kar sakta hai
router.post('/post',isAuthenticated,PostJob)//job create karne ke liye
router.get('/get',isAuthenticated,getAllJobs)
router.get('/getadminjobs',isAuthenticated,getAdminJobs)
router.get('/get/:id',isAuthenticated,getJobById)

 module.exports=router;//ab mai apne routes ko export bhi kar dunga [abb iss router index.js me bhejna hai]