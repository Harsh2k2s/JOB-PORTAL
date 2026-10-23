import Job from "./Job";
import Navbar from "./shared/Navbar"
const randomJobs=[1,2,3];//total 3 jobs hai
const Browse = () => {
  return (
    <div>
      <Navbar/>
      <div className="max-w-7xl mx-auto my-10">
        <h1 className="font-bold text-xl my-10">Search Results ({randomJobs.length})</h1>  {/*iske baad ye aayega kitne Result search hue hai(matlab total no. of jobs/length of arr) */}
        <div className="grid grid-cols-3 gap-4">
            { //abb mere ko sare card dikhane hai(iske liye mere paas jo randomJobs(3 jobs) hai na)
                randomJobs.map((item,index)=>{
                    return(
                        <Job/>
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
