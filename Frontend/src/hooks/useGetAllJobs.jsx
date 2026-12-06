import { setAllJobs } from '@/redux/jobSlice'
import { JOB_API_END_POINT } from '@/utils/constant'
import axios from 'axios'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const useGetAllJobs = () => {
    const dispatch=useDispatch();//dispatch karne ke liye mujhe leke aana parega useDispatch
    const {searchedQuery}=useSelector(store=>store.job);
    //iske andar sasbse pahle useEffect() lagao
    useEffect(()=>{
        const fetchAllJobs=async ()=>{ 
            try{//response milega, equal to await lagao & axios.get() karna saari jobs ko get karna hai
                const res=await axios.get(`${JOB_API_END_POINT}/get?keyword=${searchedQuery}`,{withCredentials:true});//& yaha get wali API provide kar do
                //(get job wali api) [bcoz mujhe saari jobs get karni hai]

                //abb mujhe response milega
                if(res.data.success){//agar ye success true ho gaya, toh uss case me mai dispatch karunga(dispatch karunga setllJobs wo wala => ye mera action tha)
                    dispatch(setAllJobs(res.data.jobs))//ye mera action tha(setAllJobs),toh isme set kya karunga => res.data jobs
                }    
            }
            catch(error){//agar koi error rah jaata hai,toh log error kar dunga
                console.log(error)
            }
        }
        fetchAllJobs();//iske andar hi iss() function ko call bhi karna hai,toh call kar diya
    },[dispatch,searchedQuery])
  
}

export default useGetAllJobs
//matalab jab bhi ye(useGetAllJobs ) function call hoga [jaha bhi ye function call hoga, ye pura code chalega,useEffect jaise hi chalega,waise hi set ho jaayega jobs]
//& Home page par isko call kar do


//mere ko get karni hai saari Jobs       [jaise hi Home page par aayenge mujhe get karni hai saari Jobs(sari latest Jobs)]



//means Home page par hi get karni hai sabhi Jobs ko    [jaise hi ham login karte hai ham Home page par aa jate hai,aur Home page par saari jobs get karni hai,matlab dikhani hai]
//toh iske liye ham custom hook create karte hai (useGetAllJobs.jsx)