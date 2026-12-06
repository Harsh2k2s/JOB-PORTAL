//abb iss new Jobs(wale button) par click karke ek new job ko create(register) karwate hai [isme bhi form wagairah use hoga,job ko create karwane ke liye]
// '/admin/jobs'  => '/admin/jobs/create' (iss wale route pe bhejna hai,jab koi iss New Jobs wale button par click karega toh[naya Job create hone wala Form khulega])
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useSelector } from 'react-redux'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import axios from 'axios'
import { JOB_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useNavigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { useState } from 'react'

const PostJob = () => { //sabse pahle iska ui build kar lenge(ki iss PostJob wala page kaise dikhega,isme ek Form hoga jisse fill karne ke baad job create hoga)
    //yaha pe state(input) bhi bana lenge taaki aapko input lene me aasani ho jaaye
    const [input, setInput] = useState({ //yaha pe input kaise lena hai,toh wo chiz bhi build karte hai.toh yaha pe input & setInput equal to useState() & yaha pe ek object{},sabse pahle kya-kya field aane wali hai
        title: "", //isme sabse pahle aayega title (input state ke andar) empty string "" initially [uske baad description,requirements,salary,location,jobType,experience,position,companyId] ye saare input state me aayenge
        description: "",
        requirements: "",
        salary: "",
        location: "",
        jobType: "",
        experience: "",
        position: 0,     //position number me,let's suppose initially 0 position
        companyId: ""
    });//itna information mere ko rakhna tha(input ke liye)
    //abb iska input kaise aayega
    const [loading, setLoading]= useState(false);//toh yaha pe ek state variable bana lo loading ke liye(initially loading false rahega
    const navigate = useNavigate();

    const { companies } = useSelector(store => store.company);//useSelector ke through mai apni saari companies ko lekar aa bhi sakta hu
    //(iss job ko create karne ke liye company list,matlab kon si company select karni hai iss job ke liye)*/}=>jis-jis company ko tum register/create kiye ho uski list laani hai

    const changeEventHandler = (e) => {//abb iska input kaise aayega,iske liye changeEventHandler equal to event(e) get karo & (input field me kuchh bhi daalne ya change karne par wo event(e) get karo,
        setInput({ ...input, [e.target.name]: e.target.value });//setInput ke through input me change(daal do)kya kar do,e.target.name me uska value set kar do
    };//spread operator(...) matlab input me jo initially tha wo toh rahega hi sath me change kya karna hai(jo uss uss input filed me change karenge wo iss input state ke andar aa jaayega)

    const selectChangeHandler = (value) => { //select(for select company) wale(input field) me se input lene ke liye,yaha ek function bana lo(selectChangeHandler) matlab iss selec t wale input field me kuchh bhi change ya select karoge toh ye function chalega,aur input ke andar wo company aa jaayega
        const selectedCompany = companies.find((company)=> company.name.toLowerCase() === value);//jo value tum select karoge na(company ki) wo value yaha milegi,agar ye company.name.toLowerCase() equal to hota hai value ke to selected company mil jaayegi
        //toh yaha pe ek variable banao which is selectedCompany isme selectedCompany aayegi,kaisse aayegi toh jo companies hai .yaha pe mai find lagaunga toh companies.find()
        setInput({...input, companyId:selectedCompany._id});//iss function ke andar se mere ko value milega,& setInput ke through iss input me wo company daal denge jo select kiye hai
    };//company_id ko update(daalunga)  karunga,& yaha pe kya daalunga selectedCompany._id  [registered company ko find karne ke liye yaha lowercase me match kara hu company name ko(kyonki jo created or registered job hai wo lowercase me provide karwaye hai]*/}

    const submitHandler = async (e) => {
        e.preventDefault();//page refresh hone par data lost hone se bachne ke liye
        try {//toh abb abb ham yaha pe ek naye job ko post kara sakte hai (yaha pe try & catch lagao, kyonki yaha par api call karne wale hai,job post hone ke baad kis page par bhejna uss page ka api)
            setLoading(true);//sabse pahle setLoading kar dunga true,kyonki yahi se loading start hoga,yahi se api call hona start hoga,aur response milega yaha par
            const res = await axios.post(`${JOB_API_END_POINT}/post`, input,{ //yaha me ham axios npm  package use karenge api(network) call ke liye,& yaha method post hoga,kyonki Job post karne jaa rahe hai,[toh yaha pe mere ko job wala api endpoint chahiye]=>Job post karne ke liye & /post
                headers:{//& api daalne ke baad mere ko jo input aa raha hai wo daal dena iss api(endpoint par) par,jisse ye sara input field (jo fill kiye hai) wo iss endpoint pe mil jaayega
                    'Content-Type':'application/json'//& yaha pe headers bhi provide kar sakte ho,& headers me isbar jo content type hoga wo json data hoga
                },
                withCredentials:true  //must be authenticated
            });
            //uske baad yaha pe response milega usme success hoga,(matlab success response milega)
            if(res.data.success){//agar ye true milta hai,toh uss case me mere ko ek message dikhana hai(success ka toast notification)
                toast.success(res.data.message);
                navigate("/admin/jobs");//& iske sath-sathe mere ko navigate kar dena hai /admin/jobs wale route(AdminJobs wale page par bhej dena hai) pe  Job create(post) hone ke baad
            }
        } catch (error) {//agar koi error aata hai toh uss case me error ka toast notification aa jaayega
            toast.error(error?.response?.data?.message || "Unauthorized/Failed to post job");
        } finally{
            setLoading(false);
        }
    }

    return (
        <div>
            <Navbar />  {/*toh yaha pe Navbar use kar lo(iss page[job create page] ke liye), & iske baad we will use one div */}
            <div className='flex items-center justify-center w-screen my-5'> 
                <form onSubmit = {submitHandler} className='p-8 max-w-4xl border border-gray-200 shadow-lg rounded-md'>  {/*abb in saare field ke box ko shadow wagairah bhi dena hai,toh isko ek form me rakh sakte hai,toh ye ek form ho jaayega(jiske andar saare fields honge(input field),jisko fill karne ke baad job create hoga*/}
                    <div className='grid grid-cols-2 gap-2'> {/*inn saare input field ko grid me rakhne ke liye ye ek div banayenge & isko grid banayenge,matlab className me grid daal denge*/}
                        <div>  {/*& iss div ke andar mere ko ek aur div use karna hai,iss div ke andar 2 chize hongi,ek toh uska label,aur dusra uska input(input field uss label ka)   */}
                            <Label>Title</Label> {/*label me sabse pahle uska title aa jaayega(job create karne jaaoge toh sabse pahle uska title aa jaayega),& uske baad ek input aayega */}
                            <Input
                                type="text"
                                name="title"
                                value={input.title}  //value me input ka title aa jaayega
                                onChange={changeEventHandler} //iss title wale input field ko change karne par changeEventHandler chalega
                                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                            />
                        </div> {/*toh iss tarah se mere pass multiple div honge,iss job ko create karne ke liye multiple input fields chahiye */}
                        <div>
                            <Label>Description</Label>
                            <Input
                                type="text"
                                name="description"
                                value={input.description}
                                onChange={changeEventHandler}
                                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                            />
                        </div>
                        <div>
                            <Label>Requirements</Label>
                            <Input
                                type="text"
                                name="requirements"
                                value={input.requirements}
                                onChange={changeEventHandler}
                                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                            />
                        </div>
                        <div> {/*Requirements ke baad Salary ki field aayegi,job ko create karne ke liye*/}
                            <Label>Salary</Label>
                            <Input
                                type="text"
                                name="salary"
                                value={input.salary}
                                onChange={changeEventHandler}
                                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                            />
                        </div>
                        <div>
                            <Label>Location</Label>
                            <Input
                                type="text"
                                name="location"
                                value={input.location}
                                onChange={changeEventHandler}
                                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                            />
                        </div>
                        <div>
                            <Label>Job Type</Label>
                            <Input
                                type="text"
                                name="jobType"
                                value={input.jobType}
                                onChange={changeEventHandler}
                                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                            />
                        </div>
                        <div>
                            <Label>Experience Level</Label>
                            <Input
                                type="text"
                                name="experience"
                                value={input.experience}
                                onChange={changeEventHandler}
                                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                            />
                        </div>
                        <div>
                            <Label>No of Postion</Label>
                            <Input
                                type="number"
                                name="position"
                                value={input.position}
                                onChange={changeEventHandler}
                                className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1"
                            />
                        </div>
                        { //yaha pe unn companies ko display karunga(company list,iss job ko post karne ke liye,ki kon si company ke liye ye job hai,to company select karne ke liye,ye bana rahe hai)*/}
                            companies.length > 0 && (
                                <Select onValueChange={selectChangeHandler}> {/*select karne wala dropdown,ki kon si company select karne hai iss job ke liye[npx shadcn-ui@latest add select]*/}
                                    <SelectTrigger className="w-full my-1 bg-white">
                                        <SelectValue placeholder="Select a Company" />
                                    </SelectTrigger>
                                    <SelectContent className="z-50 bg-white">{/*rna hai,ki kon-kon si company tumne registered kar rakhi hai abhi tak,usko select karne ke liye iss job ko post karnr ke liye*/}
                                        <SelectGroup>
                                            {
                                                companies.map((company) => { //yaha pe jo companies thi uspe map lagana hai(jo companies tumne registered kiye hai) ussime se select karna hai company iss job ko register or create karne ke liye*/}
                                                    return ( //yaha pe mere ko return karna hai selectItem, & iske andar company ka name daalna hai(company registered/created by me)
                                                        <SelectItem value={company?.name?.toLowerCase()}>{company.name}</SelectItem>
                                                    )
                                                })
                                            }

                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            )
                        }
                    </div> 
                    {
                        loading ? <Button className="w-full my-4"> <Loader2 className='mr-2 h-4 w-4 animate-spin' /> Please wait </Button> : <Button type="submit" className="w-full my-4">Post New Job</Button>
                    }
                    {
                        companies.length === 0 && <p className='text-xs text-red-600 font-bold text-center my-3'>*Please register a company first, before posting a jobs</p>
                    } {/*abb yaha ek button aayegi,iss form ko submit karne ke liye(Post New Job),jisko sumit karne par job create/post ho jaayega*/}
                </form>
            </div>
        </div>
    )
}

export default PostJob

//jis-jis company ko tum register/create kiye ho uski list laani hai,ye kaha show karni hai iss button ke uppar(registered companies ki list)
//iss job ko create(register or post) karne liye [ki iss job ki company kon si hogi]