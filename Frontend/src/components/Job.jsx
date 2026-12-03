import { Bookmark } from "lucide-react"
import { Button } from "./ui/button"
import { Avatar, AvatarImage } from "./ui/avatar"
import { Badge } from "./ui/badge"
import { useNavigate } from "react-router-dom"

const Job = ({job}) => { //yaha job get kar lo
    const navigate=useNavigate();//ham navigate use karenge,toh useNavigate ko import kar lenge
    const daysAgoFunction=(mongodbTime)=>{//yaha pe mai mongodbTime receive karunga,jo bhi createdAt hoga usko yaha pe get karunga,receive karunga
        const createdAt=new Date(mongodbTime)//& iss new date ke andar time daal dunga(ye aa jaayega mongodb wala time)
        const currentTime=new Date();//ye current date,jo abhi current me chal raha hai(current time)
        const timeDifference=currentTime-createdAt;//abb gap nikalne ke liye,ki kab create hua tha
        return Math.floor(timeDifference/(1000*24*60*60));//& return kar denge iss timeDifference ko (iski floor value)   [1day=24hrs= 24*60*60*1000   & 1sec=1000 mlsec]
    }
  return (
    <div className="p-5 rounded-md shadow-xl bg-white border border-gray-100">
        <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">{daysAgoFunction(job?.createdAt)===0 ? "Today" : `${daysAgoFunction(job?.createdAt)} days ago`}</p>  {/*kitne din pahle ye job post kiya gaya tha*/}
            <Button variant="outline" className="rounded-full" size="icon"><Bookmark/></Button>
        </div>

        <div className="flex items-center gap-2 my-2">
            <Button>  {/*ek button lunga,aur uske andar company ka logo lunga,uske liye Avatar use karunga */}
                <Avatar>
                    <AvatarImage src="https://companieslogo.com/img/orig/BAC-e7995069.png?t=1720244490"/>
                </Avatar>
            </Button>
            <div>
                <h1 className="font-medium text-lg">{job?.company?.name}</h1>
                <p className="text-sm text-gray-500">India</p>
            </div>
        </div>
        <div>
            <h1 className="font-bold text-lg my-2">{job?.title}</h1> {/*yaha pe title aayega,uske baad description aayega */}
            <p className="text-sm text-gray-600">{job?.description}</p>
        </div>
        <div className="flex items-center gap-2 mt-4">   {/*har ek badges ke liye css de dunga*/}
            <Badge className="text-blue-700 font-bold" variant="ghost">{job?.position} Positions</Badge> {/*iss job ke 12 position availiable rahenge */}
            <Badge className="text-[#F83002] font-bold" variant="ghost">{job?.jobType}</Badge> {/*ye Job Type ka badge hai(partTime ya Fulltime) */}
            <Badge className="text-[#7209b7] font-bold" variant="ghost">{job?.salary} LPA</Badge> {/*ye package ka Badge hai */}
        </div> {/*iss div ke andar badges use karunga,jaise ki uska position(jobs ka),aur uska jobTime(partTime ya fulltime),aur uske sath-sath uska LPA */}

        <div className="flex items-center gap-4 mt-4">
            <Button onClick={()=>navigate(`/description/${job?._id}`)} variant="outline">Details</Button>  {/*yaha pe ham 2 button banayenge,ek button Details ke liye, & ek save for later ke liye*/}
            <Button className="bg-[#7209b7]">Save For Later</Button>
        </div>
    </div>
  )
}
//abb mai chahta hu ki jaise hi iss job ke iss details wale button par koi click kare toh mere ko Detail page pe bhejna hai
//(means jo bhi job hai uska description dekhne wale hai)  [ ${jobId} => ye jobId dynamic hogi matlab ek variable hogi matlab iss
// jobId ke through ham iss job ka details dekhenge JobDescription page me '/description/:id' route pe]
export default Job

//ye mera job card hai
