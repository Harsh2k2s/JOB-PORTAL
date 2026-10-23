import { Bookmark } from "lucide-react"
import { Button } from "./ui/button"
import { Avatar, AvatarImage } from "./ui/avatar"
import { Badge } from "./ui/badge"
import Navbar from "./shared/Navbar"

const Job = () => {
  return (
    <div className="p-5 rounded-md shadow-xl bg-white border border-gray-100">
        <Navbar />
        <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">2 days ago</p>  {/*kitne din pahle ye job post kiya gaya tha*/}
            <Button variant="outline" className="rounded-full" size="icon"><Bookmark/></Button>
        </div>

        <div className="flex items-center gap-2 my-2">
            <Button>  {/*ek button lunga,aur uske andar company ka logo lunga,uske liye Avatar use karunga */}
                <Avatar>
                    <AvatarImage src="data:image/png;base64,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"/>
                </Avatar>
            </Button>
            <div>
                <h1 className="font-medium text-lg">Company Name</h1>
                <p className="text-sm text-gray-500">India</p>
            </div>
        </div>
        <div>
            <h1 className="font-bold text-lg my-2">Title</h1> {/*yaha pe title aayega,uske baad description aayega */}
            <p className="text-sm text-gray-600">Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias ex placeat temporibus id dicta modi reprehenderit voluptatum? Ullam, exercitationem possimus.</p>
        </div>
        <div className="flex items-center gap-2 mt-4">   {/*har ek badges ke liye css de dunga*/}
            <Badge className="text-blue-700 font-bold" variant="ghost">12 Positions</Badge> {/*iss job ke 12 position availiable rahenge */}
            <Badge className="text-[#F83002] font-bold" variant="ghost">Part Time</Badge> {/*ye Job Type ka badge hai(partTime ya Fulltime) */}
            <Badge className="text-[#7209b7] font-bold" variant="ghost">24LPA</Badge> {/*ye package ka Badge hai */}
        </div> {/*iss div ke andar badges use karunga,jaise ki uska position(jobs ka),aur uska jobTime(partTime ya fulltime),aur uske sath-sath uska LPA */}

        <div className="flex items-center gap-4 mt-4">
            <Button variant="outline">Details</Button>  {/*yaha pe ham 2 button banayenge,ek button Details ke liye, & ek save for later ke liye*/}
            <Button className="bg-[#7209b7]">Save For Later</Button>
        </div>
    </div>
  )
}

export default Job

//ye mera job card hai
