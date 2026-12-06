import { useDispatch, useSelector } from "react-redux";
import Job from "./Job";
import { setSearchedQuery } from "@/redux/jobSlice";
import { useEffect } from "react";
import useGetAllJobs from "@/hooks/useGetAllJobs";
const Browse = () => {
  useGetAllJobs();
  const {allJobs}=useSelector(store=>store.job);
  const dispatch=useDispatch();
  useEffect(()=>{
    return()=>{
      dispatch(setSearchedQuery(""));
    }
  },[dispatch]);
  return (
    <div>
      
      <div className="max-w-7xl mx-auto my-10">
        <h1 className="font-bold text-xl my-10">Search Results ({allJobs.length})</h1>  {/*iske baad ye aayega kitne Result search hue hai(matlab total no. of jobs/length of arr) */}
        <div className="grid grid-cols-3 gap-4">
            { //abb mere ko sare card dikhane hai(iske liye mere paas jo randomJobs(3 jobs) hai na)
                allJobs.map((job)=>{
                    return(
                        <Job key={job._id} job={job}/>
                    )
                })
            }
        </div>
       
      </div>
    </div>
  )
}

export default Browse


//yaha pe mai apna Browse page(component) banaunga
