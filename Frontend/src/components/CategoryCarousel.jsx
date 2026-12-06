import { Button } from "./ui/button"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel"
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchedQuery } from '@/redux/jobSlice';


//carousel means moving belt,jis par ye sab option rahenge
const category=[//abb category kya sab rakhni hai,wo sab chize mai leke aaunga sabse pahle [toh yaha pe ek arr[] rakhunga,jiske andar strings hogi]
    "Frontend Developer",
    "Backend Developer",//iske andar ye sab category rahega(moving belt means carousel par)
    "Data Science",
    "Graphic Designer",
    "Fullstack Developer"
]//ye sab apni category ho gayi (category ki arr ho gayi), abb isko display bhi karna (in saare category ko carousel par)
const CategoryCarousel = () => {
  const dispatch=useDispatch();
  const navigate=useNavigate();
  const searchJobHandler=(query)=>{
      dispatch(setSearchedQuery(query)); //seaech browse feature ke liye(koi query aayega toh,uske according dikhega)
      navigate("browse");
    }
  return (
    <div>
      <Carousel className="w-full max-w-xl mx-auto my-20">  {/*sabse pahle mujhe carousel(moving belt) chahiye,uske baad mujhe carouselContent chahiye(moving belt ke content) */}
        <CarouselContent>
          {
            category.map((cat,index)=>( //mai iss category par map lagaunga(in items ko get karne ke liye)=> yaha pe aapko cateogry(items)mil jaayenge aur sath me index bhi mil jaayenge
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 ">
                  <Button onClick={()=>searchJobHandler(cat)}variant="outline" className="rounded-full">{cat}</Button>   {/*ek mai button le leta hu kyonki mujhe sari chize button ke andar hi dikhani hai */}
                </CarouselItem>
            ))
          }
        </CarouselContent>
        <CarouselPrevious/>
        <CarouselNext/>
      </Carousel>
    </div>
  )
}

export default CategoryCarousel



//yaha pe CategoryCarousel page banaunga(means CategoryCarousel component banaunga)



//carousel => ka matlab luggage claim belt hota hai jo airports par hoti hai jahan se bagaage gol ghoom kar passenger tak aata hai.
