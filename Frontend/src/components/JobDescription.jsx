import { useParams } from "react-router-dom";
import { Badge } from "./ui/badge"
import { Button } from "./ui/button"
import axios from "axios";
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from "@/utils/constant";
import { setSingleJob } from "@/redux/jobSlice";

import { toast } from "sonner";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const JobDescription = () => {
    const {singleJob}=useSelector(store=>store.job);//yaha mere ko singleJob milegi, store se 
    const { user } = useSelector((store) => store.auth);//user ko leke aa jao, store se (store me job hogi user)
    

    const isInitiallyApplied=singleJob?.applications?.some(application=>application.applicant===user?._id) || false;//isApplied ka matlab hai ki hamme pata chalega ki user apply kiya hai ki nahi (iss job ke liye),agar 
    //singleJob ke andar application me gaya,iss applications me jitne bhi applications aaye hai uski id rakhi hai,iss application arr ke andar some method laga sakate hai,abb ye har ekk arr pe traverse kar sakta hai,
    //toh yah pe mai check kar raha hu application ke andar jo applicant(user jo iss job ko apply kiya hai) hai,agar uski id match ho jati
    //hai jo logged in user hai currently usse (agar match ho jaata hai logged in user se applicant ki id toh true,nahi to false)[agar wo user apply kiya hoga(iss job ko) to match ho jaayega applicant ki id ke sath(toh agar match nahi karti toh uss case me apply ka option aayega,matlab iss user ne abhi tak apply nahi kiya,toh apply ka option aayega iss case me)]
    const [isApplied,setIsApplied]=useState(isInitiallyApplied);//job apply hone ke baad UI change(update) karne ke liye [& iske andar isInitiallyApplied daal dunga,kyonki mere ko karna hai state update job apply hone ke baad]
    const params=useParams();//useParams se mere ko id(iss job ki id) mil jaayegi
    const jobId=params.id;
    const dispatch=useDispatch();//dispatch karne ke liye mujhe leke aana parega useDispatch

    //abb apply now pe click karke apply karwate hai,logged in user ko(toh sabse pahle yaha pe ek function banaunga => applyJobHandler)
    const applyJobHandler= async()=>{ //ye function help karega job apply karne ke liye
        try{ //jobId => (kon si job ko apply kar raha hai uski id)  [Apply job ke liye]
            const res=await axios.get(`${APPLICATION_API_END_POINT}/apply/${jobId}`, {withCredentials:true});//get isliye kyonki get method tha(apply job me route me postman par) [yaha pe mere ko application wali api use karna parega]
            // {withCredentials:true} => kynoki job apply karne wala user must be authenticated(logged in)  [jab tak withCredentials:true nahi karoge wo user authenticated nahi hoga, toh wo job apply nahi kar paayega]
            console.log(res.data);//response kya aayega
            if(res.data.success){//agar ye true hota hai response toh uss case me   [Yeh check isliye likhte hain taaki request successful hone par hi state update, toast, ya aage ka logic chale (aur spelling res.data.success rakhein, saath mein ${jobId} aur { withCredentials: true } bhi pass karein).]
                setIsApplied(true);//toh job apply karte wakt hi state ko update wagairah karna hai [toh setIsApplied ko true kar denge job apply hone ke baad] (kyonki jaise hi tum apply karoge success(res) true ho jaayega,matlab hamne apply kar diya hai,toh uss case me true kar dena hai isApplied ko setIsApplied ke through)
                //yaha pe update kar raha hu singleJob ko,matlab single jitni bhi job thi purani wali(matlab previously jo bhi data same tha,jaise ki mere ko sirf ye wala data update karna tha, total Applicant kewal update karna hai baaki saare sare data jaise: role,location,description,experience ye sab toh same hi tahega na toh wahi destructuring me kya hota hai,same chize matlab duplicate ho jaati hai,lekin fyada ye hota destructuring se duplicate toh hota hi hai uske sath hi jo bhi tumhe changes karna hai na toh jaise iss case mere ko applications ke andar jaake applicant ko change karna tha,toh usko kya kar raha hu applicant ke andar ek naya user daal de raha hu uss id ko(jo bhi logged in user hai uski id yaha daal de raha hu)  )
                const updatedSingleJob={...singleJob,applications:[...(singleJob.applications || []),{applicant:user?._id}]};// ...singleJob ka matlab purani jo job thi(jitni bhi job thi) wo to rahegi hi,update kya karna hai(changes kya karna tha application job apply hone ke baad UI par) 
                //applications ko mere ko change karna tha,toh ye ek arr tha toh isme(arr me) kya karunga,singleJob me applications thi toh usko update karunga,ye update ho jaayega uske baad update karna hai apne pass jo applicant hai usme user_id daal dunga
                dispatch(setSingleJob(updatedSingleJob));//toh uss case me mere ko (dispatch karunga ) [update singleJob hone ke baad dispatch kar dunga,setSingleJob me updatedSingleJob daal dunga]
                //it helps us to real time UI update  (job apply hone ke baad,job description me)
                toast.success(res.data.message);//uss case me sabse pahle ye message mai display karunga  [isliye lagate hain taaki job apply hone (ya kisi API action ke successful hone) par user ko screen par ek success notification pop-up (toast) dikhe aur usme backend se aaya exact message (jaise "Job applied successfully.") show ho.]
            }//job ke andar singlejob me applications & uske andar applicants hai  [toh singleJob update hui hai,toh maine redux me store 
            //kar raha hai => job me jao & singleJob me jao & see this aapke pass yaha applications ke andar application toh hai,lekin 
            //application ke andar wo applicant nahi hai,but mere ko applicant ki id chahiye,toh ye jo id(application ki id =>jobId) hai
            //usme populate karna hoga,taki aapko wo sara data mil jaaye applicant wagairah job ke application me ki iss job ko kon kon apply kiya hai =>job controller me ]
        }
        catch(error){ //agar yaha pe koi error rah jata hai toh ,uss error ko print kar do, aur sath me toast.error() me bhi error dikha dunga
            console.log(error.response?.data?.message || "Failed to apply");
            toast.error(error.response?.data?.message || "Failed to apply");
        }
    }//& iss applyJobHandler ko mai call karunga jaha par apply now ka button hoga waha par

    useEffect(()=>{
        const fetchSingleJob=async ()=>{ 
            try{//response milega, equal to await lagao & axios.get() karna saari jobs ko get karna hai
                const res=await axios.get(`${JOB_API_END_POINT}/get/${jobId}`,{withCredentials:true});//& yaha get wali API provide kar do
                //(get job wali api) [bcoz mujhe saari jobs get karni hai]

                //abb mujhe response milega
                if(res.data.success){//agar ye success true ho gaya, toh uss case me mai dispatch karunga(dispatch karunga setllJobs wo wala => ye mera action tha)
                    dispatch(setSingleJob(res.data.job));//ye mera action tha(setAllJobs),toh isme set kya karunga => res.data jobs
                    setIsApplied(res.data.job.applications.some(application=>application.applicant===user?._id))//Ensure the state is in sync with fetched data
                    //setIsApplied toh iss case me mai kya karunga jab pahli baar render hoga UI toh uss case me res.data. apne pass job 
                    //hoga,abb ye job ke andar applications hoga,applications(kyonki applications ek arr hai) ke andar some method use 
                    //karunga & iske andar apne pass application hoga,aur uss application ke andar applicant hoga & uski jo id hogi na uske 
                    //andar agar wo match ho jati hai na user ki id se(logged in user ki id se)
                } 
            }
            
            catch(error){//agar koi error rah jaata hai,toh log error kar dunga
                console.log(error);
                toast.error(error.response?.data?.message || "Failed to apply");
            }
        }
        if (jobId) fetchSingleJob();//iske andar hi iss() function ko call bhi karna hai,toh call kar diya
    },[jobId,dispatch,user?._id])//jab-jab uski jobId change hogi,(matlab jab-jab job ki id change hogi,tab-tab apne ko fetch karna hai)
  return (                //apply nahi kiya hoga toh ham iss Apply Now wala button dikhayenge warna nahi dikhayenge
    <div className="max-w-7xl mx-auto my-10">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="font-bold text-xl">{singleJob?.title}</h1> {/*iss h1 ke andar titile aayega(matlab jo bhi job ka role hoga,Frontend Developer,Backend Developer iss type ka) */}
                <div className="flex items-center gap-2 mt-4">   {/*har ek badges ke liye css de dunga*/}
                    <Badge className="text-blue-700 font-bold" variant="ghost">{singleJob?.position} Positions</Badge> {/*iss job ke 12 position availiable rahenge */}
                    <Badge className="text-[#F83002] font-bold" variant="ghost">{singleJob?.jobType}</Badge> {/*ye Job Type ka badge hai(partTime ya Fulltime) */}
                    <Badge className="text-[#7209b7] font-bold" variant="ghost">{singleJob?.salary}LPA</Badge> {/*ye package ka Badge hai */}
                </div>
            </div>
            <Button //abb mere ko ek button chahye,button isliye kyonki waha pe aap ye apply karoge(apply karne ke liye mujhe ek button chahiye)
                onClick={isApplied ? null : applyJobHandler}
                disabled={isApplied} 
                className={`rounded-lg ${isApplied ? 'bg-gray-600 cursor-not-allowed' : 'bg-[#7209b7] hover:bg-[#44056e]'}`}>
                {isApplied ? 'Already Applied' : 'Apply Now'}
            </Button>  {/*agar already applied hoga to apply nahi karunga(matlab null rakhunga click nahi karunga), agar already applied nahi hai toh apply karunga is job ko applyJobHandler ko call karke */}
        </div>
        <h1 className="border-b-2 border-b-gray-300 font-medium py-4">Job Description</h1>
        <div className="my-4">  {/*yaha aayega apna role,location,description,& experience iss type ki chize aayengi yaha pe */}
            <h1 className="font-bold my-1">Role: <span className="pl-4 font-normal text-gray-800">{singleJob?.title}</span></h1>    {/*yaha Role me span ke andar aayega title */}
            <h1 className="font-bold my-1">Location: <span className="pl-4 font-normal text-gray-800">{singleJob?.location}</span></h1>
            <h1 className="font-bold my-1">Description: <span className="pl-4 font-normal text-gray-800">{singleJob?.description}</span></h1>
            <h1 className="font-bold my-1">Experience: <span className="pl-4 font-normal text-gray-800">{singleJob?.experience} yrs</span></h1>
            <h1 className="font-bold my-1">Salary: <span className="pl-4 font-normal text-gray-800">{singleJob?.salary} LPA</span></h1>
            <h1 className="font-bold my-1">Total Applicants: <span className="pl-4 font-normal text-gray-800">{singleJob?.applications?.length}</span></h1>  {/*matlab iss job me kitne applicants hai */}
            <h1 className="font-bold my-1">Posted Date: <span className="pl-4 font-normal text-gray-800">{singleJob?.createdAt?.split("T")[0]}</span></h1> {/*matlab ye job kab post kiya gaya tha */}
        </div>            {/*singleJob ka jo createdAt hoga,usko mai split karunga,kisse split karunga T se,usko split karunga toh uska jo pahla index hoga usko mai le lunga,pahle index pe jo bhi value hoga */}
    </div>
  )
}

export default JobDescription


// npm i redux-persist => baar baar data refresh ho jaa raha hai(agar back jaate hai toh,ya fir se login karte hai to), to isko thik karne
// ke liye apne store ko persist kar dunga

