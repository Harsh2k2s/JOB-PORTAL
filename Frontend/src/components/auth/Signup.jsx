import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

import Navbar from "../shared/Navbar"
import { Input } from "../ui/input"
import { Button } from "@/components/ui/button" 
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import { USER_API_END_POINT } from "@/utils/constant"
import axios from "axios"
import { toast } from "sonner"
import { useDispatch, useSelector } from "react-redux"
import { setLoading } from "@/redux/authSlice"
import { Loader2 } from "lucide-react"


const Signup = () => {
  const [input,setInput]=useState({ //mujhe iske andar jo bhi data aayega usko get karna hai(signup or login form ko fill karenge tab jo data fill kiya ja raha hai usko get karna hai)
        fullname: "",//iske(state ke) andar ham object rakhenge(jo bhi input field rahega usko ham rakhenge)
        email: "",
        phoneNumber: "",
        password: "",
        role: "",
        file: ""
  })//ye sara data mujko get karna hai (jab user form fill karega)
  const navigate=useNavigate();
  const dispatch=useDispatch();
  const {loading}=useSelector(store=>store.auth);//mujhe yaha loading chahiye(toh chahiye ke liye useSelector)   [loading state mere store me auth store ke pass connected authSlice me se aayega]
  const changeEventHandler=(e)=>{ // (e)=> yaha event recieve hoga (jo bhi input field me change hoga usko get karna hai)
    setInput({...input,[e.target.name]:e.target.value});//ye jo bhi initial input rahega wo to rahega hi,but change karna hai(e.target.name ko e.target.value se) input filed ka jo value (data) fill kar rahe hai usse
  };//ye function tab call hoga jab user input field me kuch type karega
  const changeFileHandler = (e) => {
    setInput({...input, file: e.target.files?.[0]});
  };//jo initial input hai wo to rahe ga hi & change hoga jo file uske andar daalna hai (e.target.files?.[0]) => yaha aapko files mil jaata hai,or files ke andar jo bhi 0 index par hoga wo aapko mil jaayega
   
  const submitHandler=async (e)=>{ //or iske andar API call hone wali hai,iske liye mai async bana raha hu iss function ko(arrow function ko)
    //yaha pe ek event (e) receive karo, and jab bhi form ko submit karne jaaoge to e.preventDefault() kar dena
    e.preventDefault();//ye prevent karega ki form submit hone ke baad page reload na hoe.
    //ab mujhe API call lagani hai iske andar [data get to ho gaya form se,form me jo bhi data aayega usko to get kar liye]
    const formData=new FormData();//[yaha mujhko data bhi bhejna hai,wo kaise bhejenge(form & file wagairah),to iske liye iske data ko form me convert karna parega]
    formData.append("fullname", input.fullname);//& iss append ke andar mujhe saare field ko append karna hai 
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("password", input.password); 
    formData.append("role", input.role);
    if(input.file){//iss sab ke baad ko mujhe file bhi chahiye,to yaha pe ek check lagaunga(agar iske andar file exist karti hai to iss case me mai append karunga iss file ko)
        formData.append("file", input.file);//to apne pass formData aa jaayega
    }
    try{//isme API call hone wali hai                        [yaha pe mai formData send karne wala hu]
      dispatch(setLoading(true));
        const res = await axios.post(`${USER_API_END_POINT}/register`, formData, { //register wali ye API hai [yaha mujhko data bhi bhejna hai,wo kaise bhejenge(form & file wagairah),to iske liye iske data ko form me convert karna parega]
            headers: {//iss header ke andar jo content type hai wo daalna hai(iss baar mai formData bhej raha hu isliye )
                "Content-Type": "multipart/form-data"
            },
            withCredentials: true
        });
        if (res.data.success) {//agar ye true hota hai, to[res.data ke andar aapko success milega wo]
            navigate("/login");//kaha pe navigate karna hai(basically login page par bhej deta hu)
            toast.success(res.data.message);
        }
    }
    catch(error){
      console.log(error);
      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    }
    finally{//agar try & catch kuchh nahi chala toh loading false(means loading band) kara dunga  [agar signup nahi hua toh]
        dispatch(setLoading(false));
      }
  } 
  return (
    <div>
      <Navbar/>
      <div className="flex items-center justify-center max-w-7xl mx-auto">
        <form onSubmit={submitHandler} className="w-1/2 border border-gray-200 rounded-md p-4 my-10">
          <h1 className="font-bold text-xl mb-5">Sign up</h1>
          <div className="my-4">
            <Label>Full Name</Label>
            <Input
              type="text"
              value={input.fullname}
              name="fullname"
              onChange={changeEventHandler}
              placeholder="patel"
            />
          </div>
          <div className="my-4">
            <Label>Email</Label>
            <Input
              type="email" 
              value={input.email}
              name="email"
              onChange={changeEventHandler}
              placeholder="patel@gmail.com" 
             
            />
          </div>
          <div className="my-4">
            <Label>Phone Number</Label>
            <Input
              type="text" 
              value={input.phoneNumber}
              name="phoneNumber"
              onChange={changeEventHandler}
              placeholder="123-456-7890" 
            />
          </div>
          <div className="my-4">
            <Label>Password</Label>
            <Input 
              type="password" 
              value={input.password}
              name="password"
              onChange={changeEventHandler}
              placeholder="••••••••" 
            />
          </div>
          <div className="flex items-center justify-between"> 
              <RadioGroup 
                value={input.role} 
                onValueChange={(value) => setInput({...input, role: value})} 
                className="flex items-center gap-4 my-5"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="student" id="r1" className="cursor-pointer" />
                  <Label htmlFor="r1">Student</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="recruiter" id="r2" className="cursor-pointer" />
                  <Label htmlFor="r2">Recruiter</Label>
                </div>
              </RadioGroup>
              <div className="flex items-center gap-2 my-4">
                <Label htmlFor="profile">Profile</Label>
                <Input
                  id="profile"
                  accept="image/*"
                  type="file"
                  onChange={changeFileHandler}//jab bhi user is file input me file select karega to ye function call hoga
                  className="cursor-pointer max-w-[180px] text-xs"
                />
              </div>
          </div>
          {
            loading? <Button className="w-full my=4"><Loader2 className="mr-2 h-4 w-4 animate-spin"/>Please wait</Button> :  <Button type="submit" className="w-full my-4 bg-black text-white hover:bg-gray-800">Signup</Button>
          }
          <span className="text-sm">Already have an account? <Link to="/login" className="text-blue-600">Login</Link></span>
        </form>
      </div>
    </div>
  )
}

export default Signup

//yaha ek signup form banayenge


