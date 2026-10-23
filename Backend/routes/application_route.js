const express=require('express');
const isAuthenticated = require('../middlewares/isAuthenticated');
const { getAppliedJobs, applyJob, getApplicants, updateStatus } = require('../controllers/application.controller');
const router = express.Router(); //hamme Router milta hai express ke andar se

router.get('/apply/:id',isAuthenticated,applyJob);//ki kon si job ko apply kar raha hai(uss job ki id) iss application ke liye
router.get('/get',isAuthenticated,getAppliedJobs);
router.get('/:id/applicants',isAuthenticated,getApplicants);//admin dekhega kitne user(applicant) ne apply kiya hai[iss job ko jobId ke through]
router.post('/status/:id/update',isAuthenticated,updateStatus);//iss application ki status ko update karenge [iss application ki id ke through]


module.exports=router;