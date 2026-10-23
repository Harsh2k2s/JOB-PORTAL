import Navbar from "./shared/Navbar"
import { Badge } from "./ui/badge"

const LatestJobCards = () => { //yaha mai multiple Job cards banaunga(multiple Job card ke liye component banaunga)
  return (
    <div className="p-5 rounded-md shadow-xl bg-white border-gray-100 cursor-pointer"> {/*har ek Job card ke liye css de deta hu*/}
    <Navbar/>
        <div>                       {/*yaha pe LatestaJobcards banaunga */}
            <h1 className="font-medium text-lg">Company Name</h1>
            <p className="text-sm text-gray-500">India</p>
        </div>
        <div>
            <h1 className="font-bold text-lg my-2">Job Title</h1>
            <p className="text-sm text-gray-600">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam nobis sunt perspiciatis blanditiis.</p>
        </div>
        <div className="flex items-center gap-2 mt-4">   {/*har ek badges ke liye css de dunga*/}
            <Badge className="text-blue-700 font-bold" variant="ghost">12 Positions</Badge> {/*iss job ke 12 position availiable rahenge */}
            <Badge className="text-[#F83002] font-bold" variant="ghost">Part Time</Badge> {/*ye Job Type ka badge hai(partTime ya Fulltime) */}
            <Badge className="text-[#7209b7] font-bold" variant="ghost">24LPA</Badge> {/*ye package ka Badge hai */}
        </div> {/*iss div ke andar badges use karunga,jaise ki uska position(jobs ka),aur uska jobTime(partTime ya fulltime),aur uske sath-sath uska LPA */}
    </div>
  )
}

export default LatestJobCards


//aapko achha-achha badges mil jaayega shadcn/ui se
