import { useSelector } from "react-redux";
import LatestJobCards from "./LatestJobCards";

const LatestJobs = () => {
    const {allJobs}=useSelector(store=>store.job);
    
  return (
    <div className="max-w-7xl mx-auto my-20">
        <h1 className="text-4xl font-bold"><span className="text-[#6A38C2]">Latest & Top</span>Job Openings</h1>  {/*uske baad yaha pe bahut sari cards(job ke liye) display hongi*/}
        {/*multiple Job cards display hongi yaha par (abb cards ke liye mai ek naya component banaunga*/}
        {/*cards => multiple card ke liye mai ek naya component banaunga(LatestJobCard) */}
        <div className="grid grid-cols-3 gap-4 my-5">  {/*3 grids(cards/boxes) honge x-axis me, aur har box ke bich me 4 ka gap rahega */}
            {
                allJobs.length<=0 ? <span>No Job Available</span> : allJobs.slice(0,6).map((job)=> <LatestJobCards key={job._id} job={job}/>) //iske andar mujhe items milenge,aur uske baad uska index milega
            }{/*agar iski(allJobs length 0 nahi hai toh uss case me saari jobs print kar do Home page par latest job me*/}
        </div>
    </div>
  )
}

export default LatestJobs


//Grid ek aisi layout system hai jo items ko rows aur columns (khano) mein ek systematic jaal ki tarah arrange karne ke liye use hoti hai.


// randomJobs.slice(0,6).map((item,index)=> <LatestJobCards/>)  => yaha pe only latest Jobs aayega(0 se 6 index tak ke items(jobs) only)
//iske liye ham slice ka use karte hai[slice ek between part return karta hai,to mere ko 0 se 6 ke elements chahiye,toh ]
//slice matla 0 se6 hi chahiye baaki nahi chahiye
