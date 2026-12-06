import Navbar from "../shared/Navbar"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import { COMPANY_API_END_POINT } from "@/utils/constant"
import { useState } from "react"
import { toast } from "sonner"
import { useDispatch } from "react-redux"
import { setSingleCompany } from "@/redux/companySlice"

const CompanyCreate = () => {
    const navigate=useNavigate()
    //toh yaha company name le lete hai input se
    const [companyName,setCompanyName]=useState("")//yaha pe mai company name ka state banaunga,kyonki jab bhi user company name input karega toh usko mai yaha pe store karunga
    const dispatch=useDispatch();
    //recruiter ko company register(create) karne ke liye ye function banaya[conntinue button par click karega user/recruiter toh naya company register/create ho jaayega]
    const registerNewCompany=async()=>{//iss function ko async banate hai,kyonki isme ham api call karenge
        try{
            const res=await axios.post(`${COMPANY_API_END_POINT}/register`, {companyName},{   //iss company ke create route(register or create route pe) chale jaayenge(jaise hi koi iss continue button par click karega,toh registerNewCompany chalega & iss company/register route pe chala jaayega)
                headers:{
                    'Content-Type':'application/json'
                },
                withCredentials:true
            }); {/*[&  yaha pe company name daalna hai,company name toh apne pass hai nahi toh input se lena parega,aur yaha company name 
                provide kara denge{} me & iske sath hi yaha par register(company create) wahi user kar sakta hai jo authenticated ho],toh yaha pe Header wagaitah de sakte ho,& for authentication give withCredentials true */}
            // Handle successful response (itna karne ke baad aapko response milega, jaha pe aapconditionally check karo response agar milta hai toh)
            if(res?.data?.success){//agar ye true hota hota hai to(response,matlab company create ho jaayega)
                dispatch(setSingleCompany(res.data.company));//& yaha pe mai dispatch kar dunga,& dispatch ke andar setSingleCompany daalunga res.data.company
                toast.success(res.data.message);//yaha pe ek toast notification dikhaunga success ka, 
                const companyId=res?.data?.company?._id;//company Id aapko yaha iss tarike se mil jaayegi,ki res.data ke andar aap company bhej rahe ho udhar se & uske andar uski id(i.e _id)
                navigate(`/admin/companies/${companyId}`);//& uske sath-sath mere ko navigate karna hai kon se page pe jab wo(company) register
                //ho jaayega toh mere ko ek naye page pe usko bhejna hai basically,jaha pe wo company ko edit wagairah kar sakta hai ye wali chize toh waha pe bhej dunga
            }//yaha pe single Company aapko milegi(setSingleCompany me) => company register(create) hone ke baad
        } // /admin/companies/${companyId}  => iss naam se ek route banaunga
        catch(error){
            console.log(error);
        }
    }
  return (
    <div>
      <Navbar/>   {/*toh yaha sabse pahle Navbar lagayenge, & uske baad ek div use karenge */}
      <div className="max-w-4xl mx-auto">   {/* mx-auto => taaki left & right se thora-thora space mil jaaye */}
        <div className="my-10">
            <h1 className="font-bold text-2xl">Your Company Name</h1>
            <p className="text-gray-500">What would you like to give your company name? you can change this later.</p>  {/*yaha pe ek caption de diya */}
        </div>
        <Label>Company Name</Label> {/*& uske baad yaha pe ek label leke aayenge => Company Name & uske baad iski input field leke aayenge iss label ki(company Name ki*/}
        <Input
        type="text"
        className="my-2"
        placeholder="JobHunt, Microsoft etc."
        onChange={(e)=>setCompanyName(e.target.value)}
        />  {/*yaha pe setCompanyName kaise set karaoge,toh input wale field me aake onChange lagayenge,& iske andar event(e) receive karo & setCompanyName daalo & iske andar e.target. uski value daal do[toh jab bhi koi company name wale input filed me koi name daalega toh wo setCompanyName(state) ke andar receive ho jaayega] */}
        <div className="flex items-center gap-2 my-10"> {/*abb mere ko 2 button chahiye(cancel & continue ka) toh one more div */}
            <Button variant="outline" onClick={()=>navigate('/admin/companies')}>Cancel</Button>  {/*cancel button click karne par aapko back jana hai matlab(aapko companies wale page par jaana hai matlab => '/admin/companies' route par) */}
            <Button onClick={registerNewCompany} className="bg-[#7209b7] hover:bg-[#5b0793]">Continue</Button>
        </div>
      </div>
    </div>
  )
}

export default CompanyCreate

//ye company create karne wala page hoga(jisko(company ko) recruiter(user) create karega))  => '/admin/companies/create' route par jaane par





//momogodb wali id => _id se milti hai