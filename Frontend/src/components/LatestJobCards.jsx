
import { Badge } from "./ui/badge"
import { useNavigate } from "react-router-dom";


const LatestJobCards = ({job}) => { //yaha mai multiple Job cards banaunga(multiple Job card ke liye component banaunga)
    const navigate=useNavigate();
  return ( //yaha job aa jaayegi props me,get kar lenge yaha(saari jobs ko)
    <div onClick={()=>navigate(`/description/${job._id}`)} className="p-5 rounded-md shadow-xl bg-white border-gray-100 cursor-pointer"> {/*har ek Job card ke liye css de deta hu*/}

        <div>                       {/*yaha pe LatestaJobcards banaunga */}
            <h1 className="font-medium text-lg">{job?.company?.name}</h1>
            <p className="text-sm text-gray-500">India</p>
        </div>
        <div>
            <h1 className="font-bold text-lg my-2">J{job?.title}</h1>
            <p className="text-sm text-gray-600">{job?.description}</p>
        </div>
        <div className="flex items-center gap-2 mt-4">   {/*har ek badges ke liye css de dunga*/}
            <Badge className="text-blue-700 font-bold" variant="ghost">{job?.position} Position</Badge> {/*iss job ke 12 position availiable rahenge */}
            <Badge className="text-[#F83002] font-bold" variant="ghost">{job?.jobType}</Badge> {/*ye Job Type ka badge hai(partTime ya Fulltime) */}
            <Badge className="text-[#7209b7] font-bold" variant="ghost">{job?.salary}LPA</Badge> {/*ye package ka Badge hai */}
        </div> {/*iss div ke andar badges use karunga,jaise ki uska position(jobs ka),aur uska jobTime(partTime ya fulltime),aur uske sath-sath uska LPA */}
    </div>
  )
}

export default LatestJobCards


//aapko achha-achha badges mil jaayega shadcn/ui se

