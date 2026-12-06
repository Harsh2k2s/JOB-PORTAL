

import FilterCard from "./FilterCard"
import Job from "./Job";
import { useSelector } from "react-redux";
import { motion } from 'framer-motion';

//apni jo jobs hai wo ek nahi hongi multiple ho sakti hain
//const jobsArray=[1,2,3,4,5,6,7,8];//let's suppose 8 job hain hamare pass(job page me bahut sari job hongi)
const Jobs = () => { //ye to ho gaya Jobs ,abb iss Jobs me multiple job aayengi(toh uske liye job.jsx)
  const {allJobs,searchedQuery}=useSelector(store=>store.job);//store se store.job ke through saare jobs get kar lenge (allJobs me)

  const visibleJobs = searchedQuery
      ? (allJobs || []).filter((job) => {
          const query = searchedQuery.toLowerCase();
          return (
            job?.title?.toLowerCase().includes(query) ||
            job?.description?.toLowerCase().includes(query) ||
            job?.location?.toLowerCase().includes(query)
          );
        })
      : allJobs || [];

  return (
    <div>

        {/*wale page me aapko 2 component dikhenge, pahla toh apna filter page(jaha pe left side me apna filter hoga,
    jisme aaplog filter apply kar rahe hoge),or right side me aapke card honge job ke(jitne bhi job posting hogi,woh job posting aapki right side me dikh rahi hogi)*/}
    {/*means ye 2 pages bannewale hai*/}
           {/*abb hamare Jobs page pe Navbar bhi aayega*/}
        <div className="max-w-7xl mx-auto mt-5">
            <div className="flex gap-5">
                {/*Filter page*/}
                <div className="w-20%">
                    <FilterCard/>
                </div>
                {/*Job Card*/}
                {                //agar ek bhi job nahi mila toh ye message display karaunga  nahi toh job ko display kara dunga
                    visibleJobs.length<=0 ? <span>Job not found</span> : (//agar ek bhi job exist karta hai yaha pe toh wo display kara do
                        <div className="flex-1 h-[88vh] overflow-y-auto pb-5">
                            <div className="grid grid-cols-3 gap-4">  {/*3 dibbe honge, aur in dibbo ke bich me 5 ka gap hoga[diibe(grid) use kar rahe taaki cards apni sahi position me aaye] (grid-cols => means dibbe x-axis me rahenge)*/}
                                {//allJobs.length=0 toh job not found otherwise display kar do saari jobs ko
                                    visibleJobs.map((job) =>(   //or jo job tha(job component me) usko mai call kar dunga  yaha pe
                                        <motion.div
                                                initial={{ opacity: 0, x: 100 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: -100 }}
                                                transition={{ duration: 0.3 }}
                                                key={job?._id}>
                                                <Job job={job} />
                                        </motion.div>
                                    ))   
                                }
                            </div>
                        </div>
                    )//  {/*job ke andar job receive kar sakte ho */}
                }
            </div>
        </div>
    </div>
  )
}

export default Jobs





//margin => space outside the border
//padding => space between element & border

//div (max-w-7xl mx-auto): Iska kaam hai poore content ki width limit karna aur screen ke center me align karna.

//div (flex gap-5): Iska kaam hai andar ke items (FilterCard aur Job cards) ko side-by-side (column style) layout me arrange karna aur unke beech space dena


//ailwind me 7xl ka standard size 80rem (approx. 1280 pixels) hota hai.

//max-w-7xl ka matlab hota hai "Maximum Width: 7 Extra Large".
//Iska use kisi bhi element (jaise div) ki maximum width ko limit karne ke liye kiya jata hai taaki jab user bohot badi screen
//  (jaise Laptop ya PC) par website dekhe, toh content poori screen par stretch na ho jaye aur ek proper centered layout bane 
// rahe.
