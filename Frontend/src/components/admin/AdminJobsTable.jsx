import { Edit2, Eye, MoreHorizontal } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../ui/table"
import { useSelector } from "react-redux"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

const AdminJobsTable = () => {
    const {allAdminJobs,searchJobByText}=useSelector(store=>store.job);//jobSlice ke andar jo allAdminJobs hai(iss allAdminJobs ko get karna hai,toh ye get karenge useSelector ke through store ke andar jo apna job hai waha se)
    //yaha se allAdminJobs aa jaayega aapke pass   [& iske(allAdminJobs ke) andar mujhe searchJobByText(feature) chahiye]
   
    //toh aap yaha Filter bhi laga sakte ho(filter company by name ke liye), toh Filter ke lie sabse pahle mere ko state banana parega
    const [filterJobs,setFilterJobs]=useState(allAdminJobs); //& iske(filterCompany ke) andar initially saari wo companies daal denge
    //ek local state(filterCompany) banaya & uske andar saari(initial jo) companies thi wo daal diya,
    const navigate=useNavigate();

    //& iske baad mai useEffect use karunga
    useEffect(()=>{//& iske andar mere ko sabse pahle ye pata hona chahiye ki jo tum search kar rahe ho (matlab jo bhi search box(ke input field me) me type kar rahe ho filtering ke liye wo mujhe pata hona chahiye,toh iss chiz ko bhi mai get karunga)
        //yaha ek variable(ilteredCompany) banaunga,jiske andar jo bhi filtered company hogi wo aa jaayegi [lekin filtered company aayegi kaise,agar yaha pe company exist karti hai matlab companies.length>=0 matlab ek se jyada companies exist karti hai toh uss case me mere ko companies.filter lagana hai]
        const filteredJob=allAdminJobs?.filter((job)=>{ //& yaha pe mere ko ek single company milegi(filter karne ke baad companies me se)
            if(!searchJobByText){//agar isme(searchCompanyByText) kuchh bhi nahi hota hai,agar ye empty string hoti hai,empty string hamesa false hoti hai
                return true; //toh mere ko simple return true kar dena hai(agar search filter company me kuchh bhi nahi type kiya toh kuchh bhi display nahi hoga,matlab kuchh bhi filter kam hi nahi kara null kar dene se)
            };
            //& iske andar includes() agar matlab uske andar agar exist karta hai searchCompanyByText() isko bhi lowerCase me daalunga,ye toh company ke name se ho gaya filter
             return job?.title?.toLowerCase().includes(searchJobByText.toLowerCase()) || job?.company?.name.toLowerCase().includes(searchJobByText.toLowerCase());
             //ek toh job ke tilte se filter karenge(ki frontend ya backend developer chahiye) job ko aur dusra iss job ke company ke name se filter karenge
        });//toh yaha pe mere ko filtered company mil jaayegi,jaise hi filteredCompany milegi,setFilterCompany me filtered companpany daal dunga
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setFilterJobs(filteredJob);//toh FilterJobs ke andar filteredJob(jo job search kiye hai wo job) aa jaayega
    },[allAdminJobs,searchJobByText]);//kyonki jab-jab inme se ek chiz hoga change,toh useEffect ho jaayega call[matlab jab-jab allAdminJobs hogi change ya fir searchJobByText hogi change toh ye useEffect hoga call]
  return (     //  mx-auto => ye left * right dono side se center me le aayega(matlab dono side se space daal dega table me)
    <div className="max-w-6xl mx-auto"> {/*abhi mere ko table chahiye,toh table leke aa jao(UI table se), & abb ham iske andar TableCaption leke aayenge  */}
      <Table>
        <TableCaption>A list of your recent posted jobs</TableCaption> 
        <TableHeader> 
            <TableRow> 
                <TableHead>Company Name</TableHead>  
                <TableHead>Role</TableHead>  
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Action</TableHead>  
            </TableRow>  
        </TableHeader>
        <TableBody>
            {
                filterJobs?.map((job)=>(
                                        <TableRow key={job._id}>
                                            <TableCell>{job?.company?.name}</TableCell>
                                            <TableCell>{job?.title || "N/A"}</TableCell>
                                            <TableCell>{job?.createdAt.split("T")[0]}</TableCell>
                                            <TableCell className="text-right cursor-pointer"> 
                                                <Popover>
                                                    <PopoverTrigger><MoreHorizontal/></PopoverTrigger>
                                                    <PopoverContent align="end" sideOffset={6} className="w-36 bg-white z-50">
                                                        <div onClick={()=>navigate(`/admin/companies/${job._id}`)} className="flex items-center gap-2 w-fit cursor-pointer"> 
                                                            <Edit2 className="w-4"/>
                                                            <span>Edit</span>
                                                        </div>
                                                        <div onClick={()=> navigate(`/admin/jobs/${job._id}/applicants`)} className='flex items-center w-fit gap-2 cursor-pointer mt-2'>
                                                            <Eye className='w-4'/>
                                                            <span>Applicants</span>
                                                        </div>
                                                    </PopoverContent>
                                                </Popover>
                                            </TableCell>
                                        </TableRow>            
                ))
            }      
        </TableBody>
      </Table>
    </div>
  )
}
// /admin/jobs/${job._id} => job ko edit(update)karnewala route par chala jaayega(edit button par click karne par)
export default AdminJobsTable
//iss ...  par click karne ke baad /admin/jobs/${job._id}/applicants  route par chala jaayega iss applicants wale Eye icon ko click karke(ki kitne applicants ne iss job par apply kiya hai)
//iss applicant wale icon pe jab koi karta hai click toh apne ko applicant wale page par bhejna hai => iss route par ['/admin/jobs/${job._id}/applicants']
//issi applicant page pe hi sara listing hoga na ki kitne user ne apply kiye(iss job ko)

//same CompanyTable ke jaisa hi AdminJobsTable bhi hoga

//  {job?.company?.name}   => job ke andar company hai,& company ke andar uska naam hai => iss job ke company ka naam ke liye


