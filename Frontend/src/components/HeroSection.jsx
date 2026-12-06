import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchedQuery } from '@/redux/jobSlice';

const HeroSection = () => {
  const [query,setQuery]=useState("");//browse wala feature
  const dispatch=useDispatch();
  const navigate=useNavigate();

  const searchJobHandler=()=>{
    dispatch(setSearchedQuery(query)); //seaech browse feature ke liye(koi query aayega toh,uske according dikhega)
    navigate("browse");
  }
  return (
    <div className="text-center">
       <div className="flex flex-col gap-5 my-10">
            <span className="mx-auto px-4 py-2 rounded-full bg-gray-100 text-[#F83002] font-medium">No. 1 Job Hunt Website</span>  {/*yaha pe iss type ka ek message mai likhunga Hero section me */}
            <h1 className="text-5xl font-bold">Search, Apply & <br/> Get Your <span className="text-[#6A38C2]">Dream Jobs</span></h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate illo recusandae suscipit reiciendis sit!</p>
            {/*abb mujko ek input field banana hai,iss Herosection ke liye,toh iske liye ek div le lunga or usme input field banaunga*/}
            <div className="flex w-[40%] shadow-lg border border-gray-200 pl-3 rounded-full items-center gap-4 mx-auto">
                <input
                 type="text"
                 placeholder="Find your dream jobs" 
                 onChange={(e)=>setQuery(e.target.value)}
                 className="outline-none border-none w-full"
                />
                <Button onClick={searchJobHandler} className="rounded-r-full bg-[#6A38C2]"> {/*Browse wala feature,job search ke liye*/}
                    <Search className="h-5 w-5"/>  {/*search ka ek icon use karunga buuton ke andar, toh yaha ek search ka ek icon aa jaayega lucide-react se */}
                </Button>
            </div>
       </div>
    </div>
  )
}

export default HeroSection


//yaha par ham Hero-section page banate hai(Hero section ka component banate hai)
