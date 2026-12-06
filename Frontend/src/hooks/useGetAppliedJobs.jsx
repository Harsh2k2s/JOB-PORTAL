import { setAllAppliedJobs } from "@/redux/jobSlice";
import { APPLICATION_API_END_POINT } from "@/utils/constant";
import axios from "axios"
import { useEffect } from "react"
import { useDispatch } from "react-redux"

const useGetAppliedJobs = () => {
    const dispatch = useDispatch();

    useEffect(()=>{
        const fetchAppliedJobs = async () => {
            try {
                const res = await axios.get(`${APPLICATION_API_END_POINT}/get`, {withCredentials:true});
                console.log(res.data);
                if(res.data.success){
                    dispatch(setAllAppliedJobs(res.data.application));//application controller me getAppliedJobs application return kar raha hai,toh iske response me application aayega
                }
            } catch (error) {
                console.log(error);
            }
        }
        fetchAppliedJobs();
    },[dispatch]);
};
export default useGetAppliedJobs;
//getAppliedJobs applications ke andar jobs me aayega(allAppliedJobs aa jaayenge iss user/student ke duara)

//jab user(student) jab apne view profile wale button par click kare toh usko uska profile ke sath-sath uske duara sara applied jobs dikhe
//to isle useGetAppliedJobs.jsx naam ka hook banaya

//application,& application ke andar job & iss job ke andar applicants toh ham ye wala api application wale endpoint ko use karenge yaha
//& withCredentials true kar dena hai,otherwise get nahi hoga(applied jobs iss applications ke andar jobs ke andar se)