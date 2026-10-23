
import { Link } from 'react-router-dom'
import { Popover, PopoverContent, PopoverTrigger } from '../popover'
import { Avatar, AvatarImage } from '../avatar'
import { Button } from '../button'
import { LogOut, User2 } from 'lucide-react'

const Navbar = () => {
const user=false; //agar user nahi iss case me popover jo dikh raha hai wo popover nahi dikhega 2 button dikhega(login or signup ka)
  return (//or agar user hai to profile dikhega frontend par(means popover dikhega)
    <div className='bg-white'>
      <div className='flex items-center justify-between mx-auto max-w-7xl h-16'>
        <div>
          <h1 className='text-2xl font-bold'>
            Job<span className='text-[#F83002]'>Portal</span>
          </h1>
        </div>
        <div className='flex items-center gap-12'>
          <ul className='flex font-medium items-center gap-5'>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/jobs">Jobs</Link></li>
            <li><Link to="/browse">Browse</Link></li>
          </ul>
          {
                !user? (//agar user nahi hai,to iss case me popover nahi dikhega, 2 button dikhega(login or signup ka)
                    <div className='flex item-center gap-2'>
                      <Link to="/login"><Button variant='outline'>Login</Button></Link> 
                      <Link to="/signup"><Button className="bg-[#6A38C2] hover:bg-[#5b2ca8] text-white">Signup</Button></Link>
                    </div>
                ) : ( 
                   <Popover>
                        <PopoverTrigger asChild>
                            <Avatar className="cursor-pointer">
                                <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                            </Avatar>
                        </PopoverTrigger>
                        <PopoverContent className="w-80">
                            <div className=''>
                                <div className='flex gap-4 space-y-2'>
                                    <Avatar className="cursor-pointer">
                                        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                                    </Avatar>
                                    <div>
                                        <h4 className='font-medium '>Patel MernStack</h4>
                                        <p className='text-sm text-muted-foreground'>Lorem ipsum dolor sit amet.</p>
                                    </div>
                                </div>
                                <div className='flex flex-col my-2 text-gray-600'>
                                    <div className='flex w-fit items-center gap-2 cursor-pointer'>
                                        <User2/>
                                        <Button variant="link" className="border-none shadow-none outline-none focus-visible:ring-0">View Profile</Button>
                                    </div>
                                    <div className='flex w-fit items-center gap-2 cursor-pointer'>
                                        <LogOut/>
                                        <Button variant="link" className="focus-visible:ring-0">Logout</Button>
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

export default Navbar;



// <Link to="/login"><Button variant='outline'>Login</Button></Link>  => means Login button par click karega ,to '/login' route
//pe jaayega matlab Login page dikhayega (means Navbar ke Login button par click karenge to Login form khul jaayega)