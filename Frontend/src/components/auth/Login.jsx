import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

import { Input } from "../ui/input"
import { Button } from "@/components/ui/button" 
import { Link, useNavigate } from "react-router-dom"
import  { useEffect, useState } from 'react';
import axios from "axios"
import { USER_API_END_POINT } from "@/utils/constant"
import { toast } from "sonner"
import { useDispatch, useSelector } from "react-redux"
import { setLoading, setUser } from "@/redux/authSlice"
import { Loader2 } from "lucide-react"


const Login = () => {
  const [input,setInput]=useState({ //mujhe iske andar jo bhi data aayega usko get karna hai(signup or login form ko fill karenge tab jo data fill kiya ja raha hai usko get karna hai)
          email: "",
          password: "",
          role: "",
    })//ye sara data mujko get karna hai (jab user form fill karega)
    //useSelector hook ka kaam hota hai data ko dikhana,(useSelector ka kaam hai,store pe jana,store se state ke data ko leke aana)
    const {loading,user}=useSelector((store)=>store.auth);//abb apne pass loading aa jaayega(useSelector ke through),abb isko use kar lunga (useSelector state ke data ko show karane ka kaam karta hai)
    //useSelector yaha se store ke pass pahuchta hai,store ke pass jo ye jo store hai(auth store) in ko bula leta hai,toh store mere console par aa jaayenge(store me)
  //console.log(store.auth); => iska matlab ye auth Store tak pahuch chuka hai(auth Store se hamara auth slice ke andar jo state para hai waha tak pahuch jaaye uske liye .auth)
    //abb jo maine action(store ke andar slice me jo action) banaya tha usko dispatch kar dunga
    //useDispatch ka kaam hai,jo bhi aapne reducer ke andar jo bhi hamare actions banaye hai,unko trigger karne ka kaam karega(e.g increment or decrement action ko trigger karne ka kaam)
    const dispatch=useDispatch();//mai chahta hu login page par login kare,toh jab tak login nahi ho jaayega  tabtak ye loading(state) chalta rahe(toh loading mujko chahiye jab tak login nahi ho jaaye)
    const navigate=useNavigate();
    const changeEventHandler=(e)=>{ // (e)=> yaha event recieve hoga (jo bhi input field me change hoga usko get karna hai)
      setInput({...input,[e.target.name]:e.target.value});//ye jo bhi initial input rahega wo to rahega hi,but change karna hai(e.target.name ko e.target.value से) input filed ka jo value (data) fill kar rahe hai usse
    };//ye function tab call hoga jab user input field me kuch type karega
    
    //yaha pe ek event (e) receive karo, and jab bhi form ko submit karne jaaoge to e.preventDefault() kar dena
    const submitHandler=async(e)=>{ //or iske andar API call hone wali hai,iske liye mai async bana raha hu iss function ko(arrow function ko)
      e.preventDefault();//ye prevent karega ki form submit hone ke baad page reload na hoe.
      //uske baad mai uska input check karunga(jo bhi input aa raha haga usko console me print karunga)
      try{//isme API call hone wali hai                        [yaha pe mai formData send karne wala hu]
          dispatch(setLoading(true));//yaha se apne setLoading function ko trigger/call karunga,toh loading state update(true) ho jaayegi,Dispatch hook ke through
          const res = await axios.post(`${USER_API_END_POINT}/login`, input, { //login wali ye API hai [yaha mujhko data bhi bhejna hai,wo kaise bhejenge(form & file wagairah),to iske liye iske data ko form me convert karna parega]
              headers: {//iss header ke andar jo content type hai wo daalna hai(iss baar mai formData bhej raha hu isliye )
                  "Content-Type": "application/json"
              },
              withCredentials: true
          });
          if (res.data.success) {//agar ye true hota hai, to[res.data ke andar aapko success milega wo]
              console.log("Login User Data:", res.data.user); // Check karein ki ye undefined toh nahi
              dispatch(setUser(res.data.user));//toh user state me user aa jaayega
              // (Optional extra safety) LocalStorage mein bhi save kar lein
              localStorage.setItem("user", JSON.stringify(res.data.user));
              navigate("/");//kaha pe navigate karna hai(ek baar login hone ke baad Home page('/') pe bhej dunga)
              toast.success(res.data.message);//& yaha pe message display kar dunga uska
          }
      }
      catch(error){
        console.log(error);
        toast.error(error.response?.data?.message || "Something went wrong during login");
      }
      //agar dono me se koi ek chalega(try or catch),toh uske baad finally to chalega hi
      finally{
        dispatch(setLoading(false));
      }
    } 
    useEffect(()=>{
      if(user){
        navigate("/");
      }
    },[navigate,user]);
  return (
    <div>
      
      <div className="flex items-center justify-center max-w-7xl mx-auto">
        <form  onSubmit={submitHandler} className="w-1/2 border border-gray-200 rounded-md p-4 my-10">
          <h1 className="font-bold text-xl mb-5">Login</h1>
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
             {/*//ye check karega ki jo bhi input.role hai wo student ke equal hai ya nahi,agar hai to ye checked ho jaayega
                    //jab bhi user is radio button ko select karega to ye function call hoga
                    //ye check karega ki jo bhi input.role hai wo recruiter ke equal hai ya nahi,agar hai to ye checked ho jaayega
                    //jab bhi user is radio button ko select karega to ye function call hoga */}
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
              
          </div>
          {//loading(state) jab true hoga, toh uss case me mujhe use kar lena hai button,aur iss button ke andar mai ek loader use karunga,aur uss 
            loading? <Button className="w-full my-4"><Loader2 className="mr-2 h-4 w-4 animate-spin"/>Please wait</Button> :  <Button type="submit" className="w-full my-4 bg-black text-white hover:bg-gray-800">Login</Button>
          }
          <span className="text-sm">Don't have an account? <Link to="/signup" className="text-blue-600">Sign up</Link></span>
        </form>
      </div>
    </div>
  )
}

export default Login

//yaha ek signup form banayenge






//yaha par ek Login form banaunga jo ('/login' route pe khulta hai) => [using rafce]  (component banane ke liye rafce use karte hai,to jis naam se file rahega uss naam se component ban jaayega)