import {Link, useNavigate} from "react-router-dom"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import { Button } from "../ui/button"
import { LogOut, User2 } from "lucide-react"
import {useDispatch,  useSelector } from "react-redux"
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'

const Navbar = () => {
  //const user=false; //agar user nahi hoga uss case me (2 button dikhai dega login or Signup) & agar user hoga toh avatar image dikhega
  const { user } = useSelector((store) => store.auth); //Redux store se user state nikal lein [iske andar apne pass user aa raha hai,logged in user]
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = async () => {  //yaha pe mai logout ke liye function bana raha hu(user ko logout karne ke liye)
        try {
            const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });//iske andar mai API call logout karne wala hu,toh isko async bana do
            if (res.data.success) {//uske baad yaha pe mujhko ek response milega,agar ye hota hai true, toh uss case me
                dispatch(setUser(null));//mujhe sabse pahle dispatch karna hai [dispatch kya karunga,ki jaise hi user logout karega toh make sure rahe ki user null ho jana chahiye]
                navigate("/");//or logout karne ke baad mujhe navigate kar jana hai Home page par("/")
                toast.success(res.data.message);//uske baad yaha pe toast dikhana hai
            }
        } catch (error) {//koi error rah jata hai,toh error print kar do
            console.log(error);
            toast.error(error.response.data.message);
        }
    }
  return (
    <div className="bg-white">
      <div className="flex items-center justify-between mx-auto max-w-7xl h-16">
          <div>
            <h1 className="text-2xl font-bold">Job<span className="text-[#F83002]">Portal</span></h1>
          </div>{/*ye toh ho gaya apna left part */}

          <div className="flex items-center gap-12"> {/*uske baad mujhe ek div aur use karna hai for right part(of our navbar) */}
            <ul className="flex font-medium items-center gap-5">
              {
                  user && user.role === 'recruiter' ? ( //agar apne pass user exist hota hai & user ka role recruiter hai,toh uss case me kya-kya dikhani hai(kon-kon se page dikhane hai agar user recruiter hai toh,logged in user)
                    <>       {/*waise hi Companies par click karne par /admin/companies chale jaayenge,matlab admin ne jo companies create kari hongi uss wale page par chale jaayenge*/}
                        <li><Link to="/admin/companies">Companies</Link></li>  {/*react fragment <> ke andar ye dono pages dikhayenge conditionally render hone par recruiter ke case me */}
                        <li><Link to="/admin/jobs">Jobs</Link></li>{/*jab bhi koi iss Job pe click karega to ye jaayega:'/admin/jobs'  pe [jo admin wala jo hoga usne jo jobs create kari hongi uss wale page par jana hai] */}
                    </>
                  ) : (  //agar ye false hota hai toh uss case(matlab agar user ka role student hai) toh ye teeno pages dikhayenge,Home,Jobs,Browse
                    <>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/jobs">Jobs</Link></li>  {/* '/jobs' => ye toh hai frontend wala job(job page) */}
                        <li><Link to="/browse">Browse</Link></li>
                    </>
                  )        
              }
            </ul>
            { //agar aapke pass user nahi hota hai 2 button dikhai denge signup & Login ka
                !user ? (
                    <div className="flex items-center gap-2">
                      <Link to="/login"><Button variant="outline">Login</Button></Link>
                      <Link to="/signup"><Button className="bg-[#6A38C2] hover:bg-[#310380]">Signup</Button></Link>
                    </div>
                ) : (  //agar user hai to ye avatar dikha do(popover wala)
                    <Popover >
                      <PopoverTrigger asChild>
                        <Avatar className="cursor-pointer">
                          <AvatarImage src={user?.profile?.profilePhoto || "https://github.com/shadcn.png"} alt="@shadcn"/>
                          <AvatarFallback className="bg-[#6A38C2] text-white font-medium">
                              {user?.fullname ? user.fullname.charAt(0).toUpperCase() : "U"}
                          </AvatarFallback>
                        </Avatar>
                      </PopoverTrigger>
                      <PopoverContent className="w-80 z-50 bg-white shadow-md border">
                        <div>
                            <div className="flex gap-4 items-center">
                                <Avatar className="cursor-pointer">
                                  <AvatarImage src={user?.profile?.profilePhoto || "https://github.com/shadcn.png"} alt="@shadcn"/>
                                  <AvatarFallback className="bg-[#6A38C2] text-white font-medium">
                                      {user?.fullname ? user.fullname.charAt(0).toUpperCase() : "U"}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <h4 className="font-medium">{user?.fullname}</h4>
                                  <p className="text-sm text-muted-foreground">{user?.profile?.bio || "Welcome to Job Portal"}</p>   {/*user ke, profile ke andar hai bio (user ka bio) */}
                                </div>
                            </div>
                            <div className="flex flex-col my-2 text-gray-600 pt-3 mt-3 border border-gray-100">{/*agar user recruiter hai to ye view profile wala option nahi aayega,kyonki recruiter apna profie dekh ke kya karega(wo apna skills,bio wagairah thori daalenga,ki i am a fullstack developer) */}
                              {  
                                  user && user.role=== 'student' && (  //agar uska role student hai,tabhi ye(view profile wala button dikhega)
                                      <div className="flex w-fit items-center gap-2 cursor-pointer">
                                        <User2 className="w-4 h-4" />
                                        <Button variant="link" className="p-0 h-auto text-gray-600">
                                          <Link to="/profile">View Profile</Link>
                                        </Button>
                                      </div>
                                  )
                              }  {/*matlab yaha pe conditionally render karenge view profile ko(recruiter ke case me) */}
                              
                              <div className="flex w-fit items-center gap-2 cursor-pointer mt-2">
                                <LogOut className="w-4 h-4" />
                                <Button onClick={logoutHandler} variant="link" className="p-0 h-auto text-gray-600">Logout</Button>
                              </div>
                            </div>  
                        </div>
                      </PopoverContent>
                    </Popover>
                )
            }    
          </div>
      </div>
    </div>
  )
}

export default Navbar
//iss navbar ko apne App.jsx ke andar daalna(import karna hoga) hai



