import { Link, useNavigate } from 'react-router-dom';
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { LogOut, User2 } from 'lucide-react';
import {useDispatch, useSelector } from 'react-redux';
import { setUser } from '@/redux/authSlice';
import axios from 'axios';
import { USER_API_END_POINT } from '@/utils/constant';
import { toast } from 'sonner';

const Navbar = () => {
  //const user = true;
  const {user}=useSelector(store=>store.auth);//(user ko leke aao)user ko destructure karunga, useSelector store se(store me jaaunga,store ke andar apne pass auth hai,uske andar se isko mai destructure kar lunga)
  // 👇 Yeh line add karein
  console.log("Navbar ke andar user ki state:", user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Logout handler function
  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, {
        withCredentials: true
      });
      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Logout failed");
    }
  };
  return (
    <div className='bg-white'>
      <div className='flex items-center justify-between mx-auto max-w-7xl h-16 px-4'>
        <div>
          <h1 className='text-2xl font-bold'>
            Job<span className='text-[#F83002]'>Portal</span>
          </h1>
        </div>
        <div className='flex items-center gap-12'>
          <ul className='flex font-medium items-center gap-5'>
            <li><Link to="/">Home</Link></li>  {/*agar koi Home pe click karega toh wo '/' route pe chala jaayega(aur '/' route pe hamara Home page hai) */}
            <li><Link to="/jobs">Jobs</Link></li>
            <li><Link to="/browse">Browse</Link></li>{/*agar koi Browse link pe click karega toh wo '/browse' route pe chala jaayega(aur '/browse' route pe hamara Browse page hai) */}
          </ul>
          {
            user ? (  // 👈 Yahan sirf 'user' ya 'user?._id' likhein
              <Popover>
                <PopoverTrigger asChild>
                  <Avatar className="cursor-pointer">
                    <AvatarImage src={user?.profile?.profilePhoto || "https://github.com/shadcn.png"} alt="profile photo" />
                  </Avatar>
                </PopoverTrigger>
                <PopoverContent className="w-80">
                  <div>
                    <div className='flex gap-2 items-center'>
                      <Avatar className="cursor-pointer">
                        <AvatarImage src={user?.profile?.profilePhoto || "https://github.com/shadcn.png"} alt="profile photo" />
                      </Avatar>
                      <div>
                        <h4 className='font-medium'>{user?.fullname}</h4>
                        <p className='text-sm text-muted-foreground'>{user?.profile?.bio || user?.role}</p>
                      </div>
                    </div>
                    <div className='flex flex-col my-2 text-gray-600'>
                      <div className='flex w-fit items-center gap-2 cursor-pointer'>
                        <User2 />
                        <Button variant="link" className="border-none shadow-none outline-none focus-visible:ring-0">
                          <Link to='/profile'>View Profile</Link>  {/*view profile wale button ko bhej denge '/profile' wale route pe*/}
                        </Button>
                      </div>
                      <div className='flex w-fit items-center gap-2 cursor-pointer'>
                        <LogOut />
                        <Button onClick={logoutHandler} variant="link" className="focus-visible:ring-0">
                          Logout
                        </Button>
                      </div>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            
            ) :(
                <div className='flex items-center gap-2'>
                  <Link to="/login"><Button variant="outline">Login</Button></Link>
                  <Link to="/signup">
                    <Button className="bg-[#6A38C2] hover:bg-[#5b2ca8]">Signup</Button>
                  </Link>
                </div>
              )
          }
        </div>
      </div>
    </div>
  );
};

export default Navbar;