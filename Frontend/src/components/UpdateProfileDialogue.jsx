
import { useState } from "react"
import { Button } from "./ui/button"
import {Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Loader2 } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"
import axios from "axios"
import { USER_API_END_POINT } from "@/utils/constant"
import { toast } from "sonner"
import { setUser } from "@/redux/authSlice"



const UpdateProfileDialogue = ({open,setOpen}) => { //yaha pe open & setOpen receive kar lunga jo profile.jsx se bheje hai(state open as a props)
    const [loading,setLoading]=useState(false);//yaha ek loading state banata hu locally(matlab jatak form submit hoga ek loading chalega) (loading initially false hoga)
    const {user}=useSelector((store)=>store.auth);//yaha pe mai user ko leke aaunga,store se uselector ke through(bcoz yaha pe user ka filled data chahiye jo hamne user signup karte wakt user banaya tha)
    //store me se store.auth ke andar se mujhe user mil jaayega
    const [input,setInput]=useState({//user ka kaam hota hai ki jo initial state hoti hai na input ki usko filled kar sakte ho
        fullname:user?.fullname,
        email:user?.email, //email me user ke pass jo email hoga wo aa jaayega
        phoneNumber:user?.phoneNumber,
        bio:user?.profile?.bio, //bio hamme profile ke andar milega(user ka bio)
        skills:user?.profile?.skills?.join(", ") || "",//ye skills ek array hai,toh ispe map lagake iska skill nikal lenge & skill return kar denge
        file:user?.profile?.resume  //file me user ki resume aa jaayegi(jo resume user ke profile ke andar hai) [yaha file aayegi user ki resume wali file]
    });//Is code ka matlab hai profile update form ke input fields ko user ke pehle se maujuda data se pre-fill karna, taaki form khulte hi user ki purani details wahan pehle se dikhein aur wo unhe asani se asani se edit kar sakein.

    const dispatch=useDispatch();//toh uske liye mujhe dispatch ki jarurat hai

   

    const changeEventHandler=(e)=>{  //data get karne ke liye (yaha ek event receive karunga)
        setInput({...input,[e.target.name]: e.target.value});
    }

    //file change karne ke liye ek event Handler banaunga(fileChangeHandler)
    const fileChangeHandler = (e) => {
        const file = e.target.files?.[0];//sabse pahle file get karenge(using => e.target.files aur jo 0 index par hoga wahi hamko chahiye)
        setInput({ ...input, file });//setInput ke andar kya karege file change karne ke liye,jo input rahega wo to rahega hi,change bas file karna hai
    };

    const submitHandler = async (e) => { //yaha sabse pahle ek event(e) receive karo,
        e.preventDefault(); //& e.preventDefault() kar do nahi toh page pura refresh ho jaayega[toh page refresh na hone ke liye ham ye kae rahe hai]
       
        // [yaha pe API call lagane ke liye,sabse pahle mai inn sare input field ko form data me convert karunga,kyonki mai yaha par file bhej raha hu]
        const formData=new FormData();//Yeh JavaScript ka ek built-in object banata hai jiska naam FormData hai.
        //Matlab: Aap isse ek khaali envelope (lifafa) samajh sakte hain. Jab aap normal JSON ({ fullname: "Harsh" }) bhejte hain, toh usmein sirf text jata hai—images ya PDF files nahi ja paati. FormData ek aisa special format (multipart/form-data) banata hai jismein aap text fields aur files dono pack karke API ke through backend (Node.js/Multer) ko bhej sakte hain.
        formData.append("fullname", input.fullname);//eh us khaali envelope ke andar data daalta hai (key-value pair ke form mein).
        //"fullname" (Key / Field Name): Yeh woh naam hai jo backend expect kar raha hai (jaise Node.js mein req.body.fullname).
        //input.fullname (Value): Yeh aapke React state (input) mein store kiya gaya user ka asli naam hai jo user ne form mein type kiya hai.
        formData.append("email", input.email);
        formData.append("phoneNumber", input.phoneNumber);
        formData.append("bio", input.bio);//.append(key, value) method FormData object ke andar ek naya key-value pair add karta hai—aur agar usi key ka data pehle se maujood ho, toh uski nayi value ko usi key ke saath jod deta hai (overwrite nahi karta).
        formData.append("skills", input.skills);
        if(input.file){//yaha pe file check kar lenge,if input.file exist karti hai matlab properly usme upload hui hai toh tab formData me submit karenge matlab append karenge otherwise nahi karenge(updated file ko)
            formData.append("file", input.file);
        }
        // Yahan aage backend API call aur dispatch aayega:  [abb iske baad mai use karunga API call], so that's why use try & catch block
        try {//const yaha pe response milega equal to await axios.post(), post method hoga yaha pe kyonki update kar raha hu yaha pe(API jo maine banayi thi usme post ke hisab se update kar raha hu, login me yahi post method tha)
            setLoading(true); //yaha se loading start ho jaayegi(profile update karne lagenge toh)
            const res=await axios.post(`${USER_API_END_POINT}/profile/update`, formData,{//yaha formData me bhej dunga,formData bhejne ke baad 
                headers:{//yaha pe headers provide karo
                    'Content-Type': 'multipart/form-data'
                },
                withCredentials: true,
            });
            if(res.data.success){//iske baad tumhare pass ek response aayega
                dispatch(setUser(res.data.user));//jaise hi response aayega mai user ko dispatch karunga(kyonki updated user milega na toh usko bhi [aur usme kya karna hai apne pass jo authenticated user tha jo maine user store kar rakha hai,apne global store me swtore me toh wo user jab normally login karte time the wo user tha lekin yaha pe,lekin update karunga toh naya user milega toh usko bhi update karunga,apne redux store ko to yaha dispatch ki jarurat hai ])
                //toh yaha pe dispatch karunga,setUser & iske andar res.data.user aa jaayega
                toast.success(res.data.message);//& uske sath-sath yaha toast bhi dikha sakte ho
                setOpen(false);//& yaha pe update hone ke baad jo setOpen hai,wo false ho jana chahiye (kyonki band ho jana chahiye,)
            }
        // Yahan API call (axios) aayegi 

        } 
        catch (error) {//agar uske baad koi error rah jata hai,to log kar denge error ko iske
            console.log(error);
            toast.error(error.response?.data?.message || "Something went wrong while updating profile");//aur aap yaha pe toast error ko bhi dikha sakte ho
        }
        finally { //chahe try chale chahe catch chale, finally toh chalega hi chalega
            setLoading(false); //yaha pe loading band ho jaayegi (profile update hone ke baad)
        } 
        console.log(input);//yaha log karunga uss input ko, pahle dekhunga ki input raha hai ki nahi aa raha hai(update karne ke liye,jis field ko update karna hoga)
    };
  return (//abb iske andar hi mujhe dialogue(popup) use karne hai profile edit karne ke liye(pen icon ko click karne par)
      <Dialog open={open} onOpenChange={setOpen}> {/*jab ye open state true hoga toh dialogue popup khulega */}
        <DialogContent className="sm:max-w-[425px]" onInteractOutside={() => setOpen(false)}>  {/*back karne ke liye matlab iss form ko hatane ke liye */}
            <DialogHeader>
                <DialogTitle>Update Profile</DialogTitle>
            </DialogHeader>
            <form onSubmit={submitHandler}>{/*iske baad form use karna hai, iss form me onSubmit wagairah karenge(usse pahle andar ki chizo ko banaunga mai)*/}
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">Name</Label>
                        <Input
                            id="name"
                            name="fullname"
                            type="text"
                            value={input.fullname}//uss filled data wali value ko(user ke) get karne ke liye apne profile me
                            onChange={changeEventHandler}
                            className="col-span-3"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="email" className="text-right">Email</Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            value={input.email}
                            onChange={changeEventHandler}
                            className="col-span-3"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="number" className="text-right">Number</Label>
                        <Input
                            id="number"
                            name="phoneNumber"
                            value={input.phoneNumber}
                            onChange={changeEventHandler}
                            className="col-span-3"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="bio" className="text-right">Bio</Label>
                        <Input
                            id="bio"
                            name="bio"
                            type="text"
                            value={input.bio}
                            onChange={changeEventHandler}
                            className="col-span-3"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="skills" className="text-right">Skills</Label>
                        <Input
                            id="skills"
                            name="skills"
                            type="text"
                            value={input.skills}
                            onChange={changeEventHandler}
                            className="col-span-3"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="file" className="text-right">Resume</Label> {/*kyonki ham yaha pe resume ka file upload karane wale hai pdf wagairah*/}
                        <Input
                            id="file"
                            name="file"
                            type="file"
                            accept="application/pdf"  //kya-kya accept karna chahiye,ye wala jo file hoga
                            onChange={fileChangeHandler}
                            className="col-span-3"
                        />
                    </div>
                </div>
                <DialogFooter>
                    {
                        loading? <Button className="w-full my-4"><Loader2 className="mr-2 h-4 w-4 animate-spin"/>Please wait</Button> :  <Button type="submit" className="w-full my-4 bg-black text-white hover:bg-gray-800">Update</Button>   //loading true hota hai toh uss case me loading wale chize dikhani hai 
                    }
                </DialogFooter>
            </form>
        </DialogContent>
      </Dialog>
  )
}

export default UpdateProfileDialogue


// const {user}=useSelector(store=>store.auth);  => Is line ka matlab Redux store me se current logged-in user ka data fetch karna hai.

/*
useSelector: Yeh Redux ka ek hook hota hai jiske zariye aap apne global Redux store se koi bhi state/data component ke andar
 access (read) kar sakte hain.

store => store.auth: Yeh ek selector function hai jo batata hai ki aapko poore Redux store me se kis specific part ki zaroorat
 hai. Yaha aap store.auth slice ko access kar rahe hain (jisme authentication se related data jaise ki logged-in user ki details,
token, ya status hota hai).

const { user } (Destructuring): store.auth ke andar jo object hai, usme se destruct karke sirf user variable ko bahar nikaal 
liya gaya hai.


Aapke iss UpdateProfileDialogue component me user ke purane details (jaise unka naam, email, phone number, bio, aur skills) ko 
form ke initial state (useState) me pre-fill karna hai, taaki user ko update karte waqt apni saari details dobara na likhni pade.
 Woh saari details aapko ishi user object se milti hain.

*/




//FormData ek aisa container (multipart/form-data) hai jo normal text ke saath-saath images ya PDF files ko bhi ek saath pack karke 
//backend API ko bhej sakta hai, jabki normal JSON sirf text bhejta hai.
