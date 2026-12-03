import useGetAllJobs from "@/hooks/useGetAllJobs"
import CategoryCarousel from "./CategoryCarousel"
import Footer from "./Footer"
import HeroSection from "./HeroSection"
import LatestJobs from "./LatestJobs"

const Home = () => {
  useGetAllJobs();//yaha call kar do jiisse sari jobs Home page par aa jaayegi  [toh Home par Latest Jobs me saari jobs(allJobs) ko display karana hai]
  return (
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
