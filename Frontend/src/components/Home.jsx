import useGetAllJobs from "@/hooks/useGetAllJobs"
import CategoryCarousel from "./CategoryCarousel"
import Footer from "./Footer"
import HeroSection from "./HeroSection"
import LatestJobs from "./LatestJobs"
import { useSelector } from "react-redux"
import { useEffect } from "react"
import {useNavigate} from 'react-router-dom'

const Home = () => {
  useGetAllJobs();//yaha call kar do jiisse sari jobs Home page par aa jaayegi  [toh Home par Latest Jobs me saari jobs(allJobs) ko display karana hai]
  //toh yaha sabse pahle user leke aa jaate hai,useSelector ke through store se
  const {user}=useSelector((store)=>store.auth) //Redux store se user state nikal lein [iske andar apne pass user aa raha hai,logged in user]
  //yaha se mere ko mil jaayega user(jo logged in user hai wo)
  const navigate=useNavigate();//mere ko navigate chahiye toh useNavigate se leke aa jaayenge
  useEffect(()=>{//abb mai yaha pe useEffect lagaunga(useEffect isliye kyonki ye component jo render hoga,jo return kar raha hai yaha div ke andar[jsx return karne se pahle apna useEffect call hota hai])
    if(user?.role== 'recruiter'){ //yaha pe mai check lagaunga,ki if jo apna user hai agar uska role recruiter hai toh uss case me,mere ko kon se page pe bhejna hai
      navigate('/admin/companies')//toh uss case me mere ko '/admin/companies' (company wale page) pe shift kar dena hai
    }
  },[user, navigate]);//& yaha pe arr dependencies me kuchh pass nahi karna hai,kyonki mai chahta hu ki ye sirf ek baar hi chale,jaise hi Home page render hoga,tabhi ye check ho jaaye ki user ka role recruiter hai ya nahi[jaise hi tum Home page pe aaoge(jab koi Home page ko hit karega toh) waise hi,ye call ho jaayega ek baar useEffect ]
  //matlab jaise hi Home page render hoga,waise hi ye check ho jaayega ki user ka role recruiter hai ya nahi,agar hai toh usko '/admin/companies' pe bhej do
  //iska matlab hai jaise hi user login karega Home page par aayega,& agar user recruiter hai toh ham usko companies wale page pe navigate kar denge yaha iss Home par se
  return ( //agar user recruiter hai toh home page nahi aayega[agar user hai to ham jaayenge ispar '/admin/companies' =>company wale page par] toh iske liye condition lagayenge ki agar user hai & user ka role recruiter hai toh uss case me home page pe redirect kar do '/admin/companies' pe
    <div>
      
      <HeroSection/>
      <CategoryCarousel/>
      <LatestJobs/>
      <Footer/>    {/*ek aur component banayenge footer*/}
    </div>
  )
}
//Home page to ban gaya hai, abb hamme Jobs page aur Browse page banana hai
export default Home

//Home page me Navbar, or footer wagairah aayega

//home page me navbar ke baad Hero section aayega,fir yaha pe category carousel wala aayega,uske baad latest job aayega uske
//baad Footer aa jaayega



//category-carousel => CategoryCarousel MERN stack / React web applications mein ek visual UI component hota hai jo alag-alag job 
//categories (jaise: Frontend Developer, Data Science, Full Stack, Graphic Designer) ko ek slider / carousel ke form mein display karta hai
//[Horizontal Slider: Yeh screen par ek line mein horizontal scroll hone wale buttons ya cards ke roop mein dikhta hai. User side
// arrows (left/right) ka use karke ya drag/swipe karke scroll kar sakta hai].
