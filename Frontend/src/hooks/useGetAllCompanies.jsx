//abb mera kaam hai ki jo bhi,jitne bhi company hai usko mere ko display karmna hai(company create karne ke baad),toh jab iss wale 
//page pe aaoge companies wale page pe ('/admin/companies') toh iss page pe mere ko saare companies ko get karna hai(& display karwana hai)
//isliye ye hook banaya (useGetAllCompanies)

import { setCompanies } from '@/redux/companySlice'
import { COMPANY_API_END_POINT } from '@/utils/constant'
import axios from 'axios'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'

const useGetAllCompanies= () => {
    const dispatch=useDispatch();//dispatch karne ke liye mujhe leke aana parega useDispatch
    //iske andar sasbse pahle useEffect() lagao
    useEffect(()=>{
        const fetchCompanies=async ()=>{ //yaha companyId ko receive karunga(jis company ko get(dhundh) kar rahe hai)
            try{//response milega, equal to await lagao & axios.get() karna saari jobs ko get karna hai
                const res=await axios.get(`${COMPANY_API_END_POINT}/get`,{withCredentials:true});//& company get wali API provide kar do
                //(get company wali api) [bcoz mujhe saari companies get karni hai] => ye karoge toh saari companies get ho jaayegi

                //abb mujhe response milega
                if(res.data.success){//agar ye success true ho gaya, toh uss case me mai dispatch karunga(dispatch karunga setCompanies toh isko laaunga => ye mera action tha)
                    dispatch(setCompanies(res.data.companies))//ye mera action tha(setCompanies),toh isme set kya karunga => res.data.companies  [kyonki mai backend me companies return kar raha hu  companies get karne ke liye,companyController.js me se]
                } //toh yaha pe jo response aayega => res.data.companies
            }//toh yaha pe sara companies aa jayega (jo recruiter ne create kiya hoga,wo iss company wale page par aa jaayega)
            catch(error){//agar koi error rah jaata hai,toh log error kar dunga
                console.log(error)
            }
        }
        fetchCompanies();//iske andar hi iss() function ko call bhi karna hai,toh call kar diya
    },[dispatch]);//& yaha arr dependency[] me company ki id daal denge(jab-jab company ki id hogi change tab-tab apne ko fetch karna hai,aur yaha pe dispatch daal do )
  
}
//toh abb setSingleCompany me singleCompany aa jaayegi
export default useGetAllCompanies