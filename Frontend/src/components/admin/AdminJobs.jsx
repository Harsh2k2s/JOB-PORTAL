//yaha saari Jobs hongi
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import Navbar from "../shared/Navbar";
import AdminJobsTable from "./AdminJobsTable";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import useGetAllAdminJobs from "@/hooks/useGetAllAdminJobs";
import { setSearchJobByText } from "@/redux/jobSlice";

const AdminJobs = () => {
  useGetAllAdminJobs();//useGetAllAdminJobs(all JOBS) ko mere ko iss admin jobs wale page pe dikhana hai ('/admin/jobs')=>iss route par toh yaha call kar dunga
  //yaha pe bhi mai local state bana leta hu(search filter by name ke input field se jo bhi type karunga company name usko get katrne ke liye)
  const [input,setInput]=useState("");//or yaha pe maine empty string rakh diya initially
  const navigate=useNavigate();//yaha pe hamko navigate use karna hai,kyonki jab bhi user new company button par click karega toh usko ek naya page open karna hai,iss Companies page ke andar hi(create page)
  const dispatch=useDispatch();

  //input(state) ke andar wo searched text aate hi yaha par useEffect lagaunga
  useEffect(()=>{
    dispatch(setSearchJobByText(input));//yaha pe kar dunga dispatch,isme call kar dunga setSearchCompanyByText() & iske andar daal dunga apne input ko
  },[input,dispatch]);//useEffect kab-kab karna hai call jab-jab input(state) hoga change [kyonki mere ko har ek key press pe iss function ko call karna hai,matlab iss useEffect ko call karna hai, aur har ek key press pe mere ko redux me real time update chahiye]
  return (
    <div>
      <Navbar/>   {/*toh yaha sabse pahle Navbar lagayenge, & uske baad ek div use karenge */}
      <div className="max-w-6xl mx-auto my-10">  {/*className yaha daalemge iss div me,jisse ki mujhe uski width wagairah set karni hai,mx-auto  taaki left & right se thori-thori space le le,& my-10  taaki upar & niche se thori-thori space le le */}
        <div className="flex items-center justify-between my-5">
            <Input
            className="w-fit"
            placeholder="Filter by name, role"
            onChange={(e)=>setInput(e.target.value)}
            />  {/*ye input box hoga,isse mai search karunga companies ko [mere ko yaha ek input lena hai ,toh wo ui input se leke aa jaayenge]*/}
            <Button onClick={()=>navigate("/admin/jobs/create")} className="bg-[#7209b7] hover:bg-[#5b0793]">New Jobs</Button> {/*& uske sath hi mai ek button lunga, iss companies ke liye(jab user recruiter/admin hoga toh) */}
            {/*abb jaise hi new company button par click karta hai,toh wo ek naya page open hoga,jisme wo recruiter jobs register(create) karega(toh yaha pe onClick use karenge) */}
        </div>
      </div>
      {/*ye toh ho haya uppar wala div(jisme ye input field & ye button hai),& abb iske niche mujhe ek table use karna hai */}
      <AdminJobsTable/> {/*jo ki kon si table hogi JobsTable(AdminJobsTable),like ki kon-kon si Jobs tumne register(create) kari hai wo wali chiz aayegi yaha pe */}
    </div>
  )
}

export default AdminJobs

//& ye AdminJobs hoga wo bilkul same hoga apni companies ki tarah

//page refresh karne bhi data gayab naho hota hai,kyonki persistant data hai



















//abb mere ko Job wala chiz build karna hai,toh jaise hi koi(admin) Jobs wale link par click karta hai to Job wala page banana hai
//jiska pasth hoga => /admin/jobs  => [tph iss wale route pe aapko component banana parega, Jobs.jsx]