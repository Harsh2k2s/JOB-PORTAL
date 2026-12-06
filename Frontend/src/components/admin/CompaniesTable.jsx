import { Edit2, MoreHorizontal } from "lucide-react"
import { Avatar, AvatarImage } from "../ui/avatar"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../ui/table"
import { useSelector } from "react-redux"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"



const CompaniesTable = () => {   //kyonki mere ko text toh chahiye na toh isko(searchCompanyByText) bhi get kar lenge
    const {companies,searchCompanyByText}=useSelector(store=>store.company);//company se saari companies aa jaayengi  [store ke andar jaaunga & company se saari companies leke aaunga]
    //toh aap yaha Filter bhi laga sakte ho(filter company by name ke liye), toh Filter ke lie sabse pahle mere ko state banana parega
    const [filterCompany,setFilterCompany]=useState(companies); //& iske(filterCompany ke) andar initially saari wo companies daal denge
    //ek local state(filterCompany) banaya & uske andar saari(initial jo) companies thi wo daal diya,
    const navigate=useNavigate();

    //& iske baad mai useEffect use karunga
    useEffect(()=>{//& iske andar mere ko sabse pahle ye pata hona chahiye ki jo tum search kar rahe ho (matlab jo bhi search box(ke input field me) me type kar rahe ho filtering ke liye wo mujhe pata hona chahiye,toh iss chiz ko bhi mai get karunga)
        //yaha ek variable(ilteredCompany) banaunga,jiske andar jo bhi filtered company hogi wo aa jaayegi [lekin filtered company aayegi kaise,agar yaha pe company exist karti hai matlab companies.length>=0 matlab ek se jyada companies exist karti hai toh uss case me mere ko companies.filter lagana hai]
        const filteredCompany=companies?.filter((company)=>{ //& yaha pe mere ko ek single company milegi(filter karne ke baad companies me se)
            if(!searchCompanyByText){//agar isme(searchCompanyByText) kuchh bhi nahi hota hai,agar ye empty string hoti hai,empty string hamesa false hoti hai
                return true; //toh mere ko simple return true kar dena hai(agar search filter company me kuchh bhi nahi type kiya toh kuchh bhi display nahi hoga,matlab kuchh bhi filter kam hi nahi kara null kar dene se)
            };
            return company?.name?.toLowerCase().includes(searchCompanyByText.toLowerCase());//& iske andar includes() agar matlab uske andar agar exist karta hai searchCompanyByText() isko bhi lowerCase me daalunga,ye toh company ke name se ho gaya filter
        }) || [];
        //toh yaha pe mere ko filtered company mil jaayegi,jaise hi filteredCompany milegi,setFilterCompany me filtered companpany daal dunga
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setFilterCompany(filteredCompany);
    },[companies,searchCompanyByText]);//kyonki jab-jab inme se ek chiz hoga change,toh useEffect ho jaayega call[matlab jab-jab companies hogi change ya fir searchCompaniesByText hogi change toh ye useEffect hoga call]
  return (     //  ma-auto => ye left * right dono side se center me le aayega(matlab dono side se space daal dega table me)
    <div className="max-w-6xl mx-auto"> {/*abhi mere ko table chahiye,toh table leke aa jao(UI table se), & abb ham iske andar TableCaption leke aayenge  */}
      <Table>
        <TableCaption>A list of your recent registered companies</TableCaption> 
        <TableHeader> 
            <TableRow> 
                <TableHead>Logo</TableHead>  
                <TableHead>Name</TableHead>  
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Action</TableHead>  
            </TableRow>  
        </TableHeader>
        <TableBody>
            {
                filterCompany?.map((company)=>(
                                        <TableRow key={company._id}>
                                            <TableCell> 
                                                <Avatar>  
                                                    <AvatarImage src={company.logo}/>
                                                </Avatar>
                                            </TableCell> 
                                            <TableCell>{company.name}</TableCell>
                                            <TableCell>{company.createdAt.split("T")[0]}</TableCell>
                                            <TableCell className="text-right cursor-pointer"> 
                                                <Popover>
                                                    <PopoverTrigger><MoreHorizontal/></PopoverTrigger>
                                                    <PopoverContent side="bottom" align="end" sideOffset={6} className="w-28 p-2 bg-white z-50">
                                                        <div onClick={()=>navigate(`/admin/companies/${company._id}`)} className='flex items-center gap-2 w-fit cursor-pointer'>
                                                            <Edit2 className="w-4"/>
                                                            <span>Edit</span>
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
//& jo sari companies hai(iss companies variable me) isko yaha display kara denge (agar uski length 0 nahi hai toh=> matlab ek bhi company nahi hai,companies ki length 0)
export default CompaniesTable

//jaise hi edit wale button par click kare toh toh ye company setup wale page pe jana chahiye(edit wale page pe),toh yaha lagayenge onClick Edit par
//iss wale route par => '/admin/companies/${company._id}'   [company setup(update) wala page]




//jo ki kon si table hogi companiesTable,like ki kon-kon si companies tumne/user ne register(create) kari hai wo wali chiz aayegi yaha pe 




//                <TableHead>Logo</TableHead>  {/*toh yaha pe sabse pahle apna logo aayega 
  //              <TableHead>Name</TableHead>  {/*& uske baad Name & Date aa jaayega uss Table ka (recruiters ke pass companies page me) */}
   //             <TableHead>Date</TableHead>
   //             <TableHead className="text-right">Action</TableHead>  {/*Action me bas edit ka ek button aayega */}

//ek toh icon aa jayega edit2 ka(action me edit ke liye) & iske sath-sath yaha pe mai ek span use kar lunga,jiske andar Edit likha hoga


