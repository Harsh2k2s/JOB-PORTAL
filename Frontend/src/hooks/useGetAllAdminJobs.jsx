import { setAllAdminJobs } from '@/redux/jobSlice'
import { JOB_API_END_POINT } from '@/utils/constant'
import axios from 'axios'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'

const useGetAllAdminJobs = () => {
    const dispatch=useDispatch();//dispatch karne ke liye mujhe leke aana parega useDispatch
    //iske andar sasbse pahle useEffect() lagao
    useEffect(()=>{
        const fetchAllAdminJobs=async ()=>{ 
            try{//response milega, equal to await lagao & axios.get() karna saari jobs ko get karna hai
                const res=await axios.get(`${JOB_API_END_POINT}/getadminjobs`,{
                    withCredentials:true
                });//& yaha get wali API provide kar do [iss wale route pe hit karna hai => http://localhost:8000/api/v1/job/getadminjobs]
                //(get job wali api) [bcoz mujhe saari jobs get karni hai]

                //abb mujhe response milega
                if(res.data.success){//agar ye success true ho gaya, toh uss case me mai dispatch karunga(dispatch karunga setllJobs wo wala => ye mera action tha)
                    dispatch(setAllAdminJobs(res.data.jobs))//ye mera action tha(setAllJobs),toh isme set kya karunga => res.data jobs
                }    
            }
            catch(error){//agar koi error rah jaata hai,toh log error kar dunga
                console.log(error)
            }
        }
        fetchAllAdminJobs();//iske andar hi iss() function ko call bhi karna hai,toh call kar diya
    },[dispatch])
  
}

export default useGetAllAdminJobs