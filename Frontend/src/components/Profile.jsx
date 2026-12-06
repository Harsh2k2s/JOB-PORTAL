import { Contact, Mail, Pen } from "lucide-react"
import { Avatar, AvatarImage } from "./ui/avatar"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"
import { Label } from "./ui/label"
import AppliedJobTable from "./AppliedJobTable"
import { useState } from "react"
import UpdateProfileDialogue from "./UpdateProfileDialogue"
import { useSelector } from "react-redux"
import useGetAppliedJobs from "@/hooks/useGetAppliedJobs"

//const skills=["Html", "Css", "Javascript", "Reactjs"] //yaha pe mai ek skills array[] bana leta hu(ye apni kuchh skills ho gayi,toh issi skills ko use karte hue yaha pe niche mai skilss ko display karunga)

const Profile = () => {
  useGetAppliedJobs();
  const [open,setOpen]=useState(false);//initially isse(iss open state ko) false rakhenge, (kyonki initially koi bhi chiz open nahi hoga)
  //profile ke andar ke sabhi chizo ko dynamic karna hai(change karne ke liye,profile page ko dynamically),toh iske liye, yaha pe mujhko user chahiye,kaha se chahiye useSelector se store se
  const {user}=useSelector(store=>store.auth);//iss user ke andar sab kuchh mil jaayega  [matlab store ke andar se user le liye toh user ka sabkuchh mil jaayega]
  return (   //ye khulega kab jab user iss par click karega tab(iss pen icon par tab ek pop up khulega jisme ham apne profile ko edit kar paayenge)
    <div>
      <div className="max-w-4xl mx-auto bg-white border border-gray-200 rounded-2xl my-5 p-8">
        <div className="flex justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src="https://companieslogo.com/img/orig/BAC-e7995069.png?t=1720244490" alt="profile"/>
              </Avatar>
              <div>
                  <h1 className="font-medium text-xl">{user?.fullname}</h1>     {/*yaha pe user ka fullname aa jaayega profile */}
                  <p>{user?.profile?.bio}</p>    {/*yaha pe user ka description ho jaayega(dynamically) */}
              </div>
            </div>
          <Button onClick={()=>setOpen(true)} className="text-right" variant="outline"><Pen/></Button> {/*abb mere ko yaha pe ek edit ka button daalna hai(& iss button ke andar ek pen icon use karunga) */}
        </div>
        <div className="my-5"> {/*iss div ke andar mere ko mail ka icon chahiye */}
          <div className="flex items-center gap-3 my-2">
            <Mail/>
            <span>{user?.email}</span>
          </div>
          <div className="flex items-center gap-3 my-2">
            <Contact/>
            <span>{user?.phoneNumber}</span>
          </div>
        </div>
        <div className="my-5">
          <h1 className="font-bold text-gray-700">Skills</h1>
          <div className="flex items-center gap-1">
              {  //is Skills heading ke baad apne skills ko display karaunga
                user?.profile?.skills.length !==0 ? user?.profile?.skills.map((item,index)=> <Badge key={index}>{item}</Badge>) : <span>NA</span>//  ( [1,2,3,4] => ye meri kuchh skills hai, ispe mai map lagaunga) =>iske andar 2 chiz milega item & index(skills ke andar) & iske sath-sath map lagake Badge ko return kara dunga
              }
          </div>
        </div>
        <div className="grid w-full max-w-sm items-center gap-1.5"> {/*abb baari aati hai resume dikhane ki */}
            <Label className="text-md font-bold">Resume</Label> {/*uske baad mujhe uska resume display karna hai */}
              {/*agar resume hai to mujhe resume dikhana hai(ek link resume ka use kar leta hu) */}
              {user?.profile?.resume ? (
                <a target="_blank" rel="noreferrer" href={user?.profile?.resume} className="text-blue-500 w-full hover:underline cursor-pointer">
                  {user?.profile?.resumeOriginalName || "View Resume"}
                </a>
              ) : (
                <span>NA</span>  // target="blank" => iska matlab agar jab bhi ispe koi open karega toh ye ek naya window me open karega(blank ka matlab)
              )}
        </div>
      </div>
      <div className="max-w-4xl mx-auto bg-white rounded-2xl">
          <h1 className="font-bold text-lg my-5">Applied Jobs</h1> {/*tum jitne saare jobs me applied kiye honge,wo saare jobs yaha pe display hongi */}
          {/*Application Table (matlab jaha pe tumhare saare Applications,matlab jo bhi tum apply kiye ho na jis bhi company me wo sab display hone wala hai) (toh wo Jobs display ke liye mujhe use karna hoga ek Table) */}
          {/*toh iske liye ek component bana lete hai AppliedJobTable */}
          <AppliedJobTable/>
      </div>
      <UpdateProfileDialogue open={open} setOpen={setOpen}/> {/*yaha pe dialogue ke andar jo bhi form hoga,wo open hoga(open true karne se iss pen icon ke uppar ek popup me dialogue form khulega) */}
      {/*iske andar mai open & setOpen dono bhej dunga, kyonki iss wale component me(UpdateProfileDialogue me) hamko open & setOpen chahiye isliye bhej raha hu,toh waha pe mujhe wo pop banana hai*/}
    </div>//UpdateProfileDialogue naam ka ek component bana lunga(jisme pop banana hai profile edit ke liye pen icon par) kyonki jyada lamba hoga toh component bana lenge har ek chiz ke liye
  )
}

export default Profile
