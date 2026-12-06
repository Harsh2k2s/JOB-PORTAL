import { ArrowLeft, Loader2 } from "lucide-react"   //ye company ko setup(update) karne wala page hai: [company create(or register) hone ke baad]
import Navbar from "../shared/Navbar"
import { Button } from "../ui/button"
import { Label } from "../ui/label"
import { Input } from "../ui/input"
import { useEffect, useState } from "react"
import axios from "axios"
import { COMPANY_API_END_POINT } from "@/utils/constant"
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "sonner"
import { useSelector } from "react-redux"
import useGetCompanyById from "@/hooks/useGetComapanyById"

const CompanySetup = () => {
    const params=useParams();//hamme company_id ki jarurat hai(route banane ke liye),toh ye company_id aaram se mil jayegi params se
    useGetCompanyById(params.id)//& yaha isko(useGetCompanyById) call kar do,& yaha pe params.id(company_id params se leke daal dunga) iske andar
    //& yaha pe state variable banao taaki ham input ko get kar sake(input field me jo bhi likhenge usko get karne ke liye)
    const [input,setInput]=useState({ //yaha pe kya-kya rakhna hai field,input state me,sabse pahle yaha pe name aa jaayega company ka iss form me,abhi isko empty string rakho initially,then description,uske baad location,website,& file[jab input field me change ya kuchh likhenge to ye iss input state ke andar aa jaayega]
        name:"",
        description:"",
        website:"",
        location:"",
        file:null
    }); //file jo uska logo hoga (uss company ka)
    const {singleCompany}=useSelector(store=>store.company);//& yaha pe mai singleCompany receive karunga [useSelector ke through store se]
    const [loading,setLoading]=useState(false);//& yaha pe ek loading bhi bana sakte ho & initially isko false rakhte hai(kyonki kari-karayi chize nahi hoti hai)
    
    const navigate=useNavigate();

    //abb iska input kaise lena hai,toh uske liye changeEventHandler banaye,
    const changeEventHandler=(e)=>{//sabse pahle yaha event(e) receive karo,& jab event(e) jaayega toh setInput kar dena hai
        setInput({...input,[e.target.name]:e.target.value});// ...input =>spread operator input matlab jo bhi purana chiz hoga wo same as it is rahega & mere ko change kya karna hai
    }//mere ko change karnaa hai jo e.target.name hai usko mere ko change karna hai e.target.value se, toh ye set kar dena hai [matlab jo input filed me daalenge,wo yaha input state me receive ho jaayega]

    //jab bhi koi user(admin) company ke form me logo input field me kuchh daale(chnge karne ke liye karega),toh wo yaha sabse pahle yaha event(e) me receive ho jaayega & usko setInput ke through input me daal do wo value(uss logo file ko)
    const changeFileHandler=(e)=>{//yaha pe event(e) karo & yaha pe setInput (change kya karna hai file,matlab file daalne par input ke andar file aa jaayega)
        const file=e.target.files?.[0];//toh ye file leke aana parega,iske andar 0 index pe jo bhi hoga
        setInput({...input,file});//setInput ke andar change kya karna hai file [toh ye file leke aana parega,]
    }//abb yaha tum file bhej rahe ho(company logo ka image),toh file bhejne ke liye ham kya use karte hai formData

    const submitHandler=async(e)=>{ //sabse pahle event(e) receive karo [prevent default karna hai mere ko,otherwise page pura refresh ho jaayega]
        e.preventDefault();
        //console.log(input);//& uske baad log kar dunga jo bhi apne pass input hoga(check karunga ki sara input yaha aa raha hai ki nahi aa raha hai)
        //to yaha pe ek formData create karunga(file ko bhejne ke liye)
        const formData=new FormData();//formData aa gaya hai,abb iske andar saari field ko append(last me add) karwana hai
        formData.append("name",input.name);//yaha company ka name hoga, input.name(jo input field me company ka naam daalenge)
        formData.append("description",input.description);
        formData.append("website",input.website);
        formData.append("location",input.location);
        if(input.file){//abb yaha pe file ke liye mai check lagaunga ki input.file [wo exist karti hai tabhi mai isko append karunga iss logo file ko]
            formData.append("file",input.file);//isbar file ko append karunga(orr iss file me input.file aayega)
        }
        //toh ye sab chize hone ke baad mere ko API call karna hai idhar
        try{ //toh yaha pe API call karne ke liye sabse pahle try & catch lagaunga
            setLoading(true);//jaise hi ye start hoga toh setLoading ko kar dunga true(matlab loading start ho jaayega)
            //yaha pe ek response milega aapko(kyonki yaha chizo ko update kar rahe hai toh put method hoga)
            const res=await axios.put(`${COMPANY_API_END_POINT}/update/${params.id}`,formData,{ //yaha company wala chahiye(page),toh yaha pe & yaha iss company ki id laga do api me(using params)
                //& iske baad mere ko yaha form data dena hai,& uske baad authentication check & give headers
                headers:{       // [${COMPANY_API_END_POINT}/update/${params.id}] => '/admin/companies/update/company_id' => company ko update karne wala route
                    'Content-Type':'multipart/form-data'
                },//kyonki mai isme file bhej raha hu toh ye multipart form data hoga
                withCredentials:true
            });
            if(res.data.success){//abb mere ko yaha response jaise hi milega (jaise hi true hota hai)
                toast.success(res.data.message)//toh uss case me ye notification dikhana hai res ka success wala
                navigate("/admin/companies");//& isko mere ko bhejna bhi hai kon se page pe /admin/companies  page pe phir se bhej dena hai (company details update hone ke baad iss form ko)
            }
        }
        catch(error){//& yaha pe koi error rah jata hai toh log me error print kar do 
            console.log(error);
            toast.error(error?.response?.data?.message || "Something went wrong");//& koi error rah jata hai toh usko bhi toast notification me dikha sakte ho
        }
        finally{
            setLoading(false);
        }
    };//yaha company ki information update ho rahi hai,toh company wale route me jaayenge

    //singleCompany receive hone ke baad
    //& abb iss singleCompany ki help se abb yaha pe isme data fill karwa sakte hai
    useEffect(()=>{//jaise hi iss page(CompanySetup page) par koi recruiter aayega sabse pahle useEffect chalega(call hoga)
        if (!singleCompany) return;
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setInput({ //toh yaha pe setInput me ye sara field aa jaayega & isko fill karwa sakte hai
            name: singleCompany.name || "",  //name rahega to name nahi toh empty string("")
            description: singleCompany.description || "",
            website: singleCompany.website || "",
            location: singleCompany.location || "",
            file: singleCompany.file || null //aur file ko null hi rahne do
        });
    },[singleCompany])//aur jab bhi singleCompany hogi change,tab-tab mere ko call karna hai (iss useEffect ko)

  return (
    <div>
      <Navbar/>
      <div className="max-w-xl mx-auto my-10">
        {/*company register hone ke baad ye ek form aayega user(admin) ke pass*/}
        <form onSubmit={submitHandler}> {/*& iske baad mere pass ek form hoga,kyonki form hi hoga jaha par user(admin/recruiter) update kar raha hoga input field wagairah sab daalke */}
            <div className="flex items-center gap-5 p-8">
                {/*& iss form ke andar ham input lenge,toh input me kya-kya hoga,ek toh sabse pahle top me ek back ka button aayega,toh yaha pe ek button leke aaunga mai */}
                <Button type="button" onClick={()=>navigate("/admin/companies")} variant="outline" className="flex items-center gap-2 text-gray-500 font-semibold">  {/*& iss Button me ek icon bhi use kar lunga, &span tag ke andar text Back likhunga uss icon ko */}
                    <ArrowLeft/>  {/*back wale button ko jaise click karunga toh mai navigate kara dunga companies wale page pe(/admin/companies => iss route par) iss company ko update karne wale page par se*/} 
                    <span>Back</span>
                </Button>
                <h1 className="font-bold text-xl">Company Setup</h1>  {/*& button ke just niche ek h1(heading) jisme company setup likha hoga*/}
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <Label>Company Name</Label> {/*& yaha pe Label use karunga,input field ke liye(Company Name ka) */}
                    <Input
                        type="text"
                        name="name"
                        value={input.name}
                        onChange={changeEventHandler}
                    />
                </div>
                <div>
                    <Label>Description</Label> {/*& yaha pe Label use karunga,input field ke liye(Company ke description ka) */}
                    <Input
                        type="text"
                        name="description"
                        value={input.description}
                        onChange={changeEventHandler}
                    />
                </div>
                <div>
                    <Label>Website</Label> {/*& yaha pe Label use karunga,input field ke liye(website ka) */}
                    <Input
                        type="text"
                        name="website"
                        value={input.website}
                        onChange={changeEventHandler}
                    />
                </div>
                <div>
                    <Label>Location</Label> {/*& yaha pe Label use karunga,input field ke liye(Location ka) */}
                    <Input
                        type="text"
                        name="location"
                        value={input.location}
                        onChange={changeEventHandler}
                    />
                </div>
                <div> {/*aur ye ek div aur aayega logo ke liye */}
                    <Label>Logo</Label> {/*& yaha pe Label use karunga,input field ke liye(company Logo ka),& yaha pe ye kya-kya accept kar sakte hao wo daalna hai sirf image accept kar sakte hai accept="image/*" => * ka matlab koi bhi image chahe jpg ho chahe png ho */}
                    <Input
                        type="file"
                        accept="image/*"
                        onChange={changeFileHandler}
                    />
                </div>
            </div>       {/*& yaha iss Update wale buton par loading laga dunga(uske baad company update ho jaayega,iss form ko update karne ke baad) */}
            {//loading(state) jab true hoga, toh uss case me mujhe use kar lena hai button,aur iss button ke andar mai ek loader use karunga,aur uss 
                loading? <Button className="w-full my-4"><Loader2 className="mr-2 h-4 w-4 animate-spin"/>Please wait</Button> :  <Button type="submit" className="w-full my-4 bg-black text-white hover:bg-gray-800">Update</Button>
            } 
        </form>
      </div>
    </div>
  )
}

export default CompanySetup

//new company create(register) hone par(admin) ke pass ye company setup page khulehga
