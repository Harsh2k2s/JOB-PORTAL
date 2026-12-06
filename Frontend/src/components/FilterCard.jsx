//Filtercard me basically 2 chiz chahiye
import { useEffect, useState } from "react"
import { Label } from "./ui/label"
import { RadioGroup, RadioGroupItem } from "./ui/radio-group"
import { useDispatch } from 'react-redux'
import { setSearchedQuery } from '@/redux/jobSlice'

//Filter card me ek toh filter type chahiye (ki aaplog location ke hisab se Filter kar rahe ho,ya fir Industry,ya fir salary ke hisab se filter kar rahe ho job ko )

const filterData=[ //uske baad dusra hamme uski hamme array chahiye(har ek type ki array chahiye,jaise tumne dekha hoga top pe ek location,fir uske niche saari location,& top pe Industry fir uske baad saari industry,& salary uske baad niche saari salary)
    {//toh yaha pe ek array crerate karunga(array of an object hoga,isme 2 chiz chahiye,ek toh filterType)
        filterType:"Location",  //ye Location based ho jaayega(means location ki filter hogi)
        array:["Delhi NCR", "Banglore", "Hyderabad", "Pune", "Mumbai"] //uske baad uski array chahiye mujhko(Locationwise filter ke liye => means location ki filter ke liye array)
    },
    {//ye mera dusra object hoga
        filterType:"Industry",  //ye Location based ho jaayega(means location ki filter hogi)
        array:["Frontend Developer", "Backend Developer", "FullStack Developer"] //uske baad uski array chahiye mujhko(Locationwise filter ke liye => means location ki filter ke liye array)
    },
    {
        filterType:"Salary",  //ye Location based ho jaayega(means location ki filter hogi)
        array:["0-40k", "42k-1lakh", "1-5lakh"] //uske baad uski array chahiye mujhko(Locationwise filter ke liye => means location ki filter ke liye array)
    }
]
const FilterCard = () => {
    const [selectedValue, setSelectedValue] = useState('');
    const dispatch = useDispatch();
    const changeHandler = (value) => {
        setSelectedValue(value);
    }
    useEffect(()=>{
        dispatch(setSearchedQuery(selectedValue));
    },[dispatch,selectedValue]);//ye kab hoga call jab selected value hogi change
  return (
    <div className="w-full bg-white p-3 rounded-md">
      <h1 className="font-bold text-lg">Filter Jobs</h1>
      <hr className="mt-3"/>  {/*ek mai horizontal row de deta hu*/}
      <RadioGroup value={selectedValue} onValueChange={changeHandler}>
        {
            filterData.map((data,index)=>(  //iske(filterData ke) andar jo data hoga wo aur index
                <div>
                    <h1 className="font-bold text-lg">{data.filterType}</h1>
                    {
                        data.array.map((item,idx)=>{
                            const itemId = `id${index}-${idx}`
                            return(
                                <div className="flex items-center space-x-2 my-2">
                                    <RadioGroupItem value={item} id={itemId} />
                                    <Label  htmlFor={itemId}>{item}</Label>
                                </div>
                            )
                        })
                    }
                </div>
            ))
        }
      </RadioGroup>
    </div>
  )
}

export default FilterCard

//yaha pe mai FilterCard banaunga apne JobCard ke liye
