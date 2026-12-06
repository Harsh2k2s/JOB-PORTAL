import { setSingleCompany } from '@/redux/companySlice'
import { COMPANY_API_END_POINT } from '@/utils/constant'
import axios from 'axios'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'

const useGetCompanyById = (companyId) => {
    const dispatch=useDispatch();//dispatch karne ke liye mujhe leke aana parega useDispatch
    //iske andar sasbse pahle useEffect() lagao
    useEffect(()=>{
        const fetchSingleCompany=async ()=>{ //yaha companyId ko receive karunga(jis company ko get(dhundh) kar rahe hai)
            if (!companyId) return;
            try{//response milega, equal to await lagao & axios.get() karna saari jobs ko get karna hai
                const res=await axios.get(`${COMPANY_API_END_POINT}/get/${companyId}`,{withCredentials:true});//& company get (by id) wali API provide kar do
                //(get company wali api) [bcoz mujhe saari companies get karni hai]

                //abb mujhe response milega
                if(res.data.success){//agar ye success true ho gaya, toh uss case me mai dispatch karunga(dispatch karunga setSingleCompany wo wala => ye mera action tha)
                    dispatch(setSingleCompany(res.data.company))//ye mera action tha(setSingleCompany),toh isme set kya karunga => res.data company
                } //toh yaha pe jo response aayega => res.data company 
            }
            catch(error){//agar koi error rah jaata hai,toh log error kar dunga
                console.log(error)
            }
        }
        fetchSingleCompany();//iske andar hi iss() function ko call bhi karna hai,toh call kar diya
    },[companyId,dispatch]);//& yaha arr dependency[] me company ki id daal denge(jab-jab company ki id hogi change tab-tab apne ko fetch karna hai,aur yaha pe dispatch daal do )
  
}
//toh abb setSingleCompany me singleCompany aa jaayegi
export default useGetCompanyById 
//matalab jab bhi ye(useGetCompanyById  ) function call hoga [jaha bhi ye function call hoga, ye pura code chalega,useEffect jaise hi chalega,waise hi set ho jaayega company]
//& Home page par isko call kar do


//toh mai jaise hi iss page pe aaunga CompanySetup page par(matlab '/admin/companies/company_id' =>uss company ki id ki page par) aaunga
//waise hi mere ko usko(matlab iss companySetup wale page par se singleCompany wale page pe fetch kar dunga), tabhi yaha par mai uska
//details show kar sakta hu(name,description,website,location etc). toh mai yaha pe ek hook banaunga(useGetCompanyById.jsx)


//Yeh ek custom hook (useGetCompanyById) hai jo di gayi companyId ke basis par backend API se us ek company ki details fetch karta hai.
//Response milne par dispatch(setSingleCompany(res.data.company)) ke zariye us company ka data Redux store mein save kar deta hai. Isse jab
//recruiter CompanySetup page par jaata hai, to us company ka existing data store se mil jaata hai aur form mein pre-fill ya update karne 
//ke liye ready rehta hai. Jab bhi companyId badalti hai, useEffect dobara chal kar naya data le aata hai.