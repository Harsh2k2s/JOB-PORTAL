import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import Login from './components/auth/Login'
import Signup from './components/auth/Signup'
import Home from './components/Home'
import Jobs from './components/Jobs'
import Browse from './components/Browse'
import Profile from './components/Profile'
import Companies from './components/admin/Companies'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setUser } from '@/redux/authSlice'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import Navbar from './components/shared/Navbar'
import JobDescription from './components/JobDescription'
import CompanyCreate from './components/admin/CompanyCreate'
import CompanySetup from './components/admin/CompanySetup'
import AdminJobs from './components/admin/AdminJobs'
import PostJob from './components/admin/PostJob'
import Applicants from './components/admin/Applicants'
import ProtectedRoute from './components/admin/ProtectedRoute'


// 1. Create a Layout component that includes the Navbar and an Outlet for nested routes
const Layout = () => {
  return (
    <div>
      <Navbar />
      <Outlet /> 
    </div>
  )
}

//createBrowserRouter([]) => ye ek arr hai,jiske andar object pass karna hota hai(object ke andar 2 chiz hoti hai path,element ,& children hota hai) ,ye ek router create karne ke liye use hota hai.

const appRouter=createBrowserRouter([  // react-router-dom ko set up kar lenge  [abb '/login' pe jaaunga toh Login wala page dikhna chahiye, toh iske liye react-router-dom ko setup kar lunga]
    {
        element: <Layout />,
        children: [
            {
              path: '/',  //The root path ('/') renders the <Home/> component.
              element: <Home/>
            },//aapka '/' wala jo path hai, uspe element me kya dikhaoge wo chiz daalna hai(hamme Home page dikhana hai, to <Home/> component daal denge isme)
            {//abb hame Jobs ke liye route(path) banana hai(aur Browse page ke liye bhi route banana hai) [means '/jobs' wale route pe ham job page pe chale jaayenge]
              path: '/jobs',
              element: <Jobs/> //element me wo wala page jo aap show karana chahte hai(jaise ham '/jobs' route pe Jobs page dikhana chahte hai)
            },
            {
              path: '/browse',
              element: <Browse/>
            },
            {
              path: '/profile',   // '/profile' route pe jaayega toh Profile page pe jaayega
              element: <Profile/> 
            },
            {//jo bhi job hai uska description dekhne wale hai(iss Details wale button ko click karne par ye description page pe jaayega)
              path: '/description/:id', //matlab ham dekhne wale hai ki opening kitni hai,kitne applicants apply kiye hai iss job ko(iss job id ke through)(matlab detail page or description page)
              element: <JobDescription/> //iss route pe koi bhi jaayega toh ye component JobDescription page dikhega
            }
        ]
    },

    {
      path: '/login', //The '/login' path renders the <Login/> component.
      element: <Login/>
    }, // '/login' path(route) par jaane par <Login/> component(page) dikhega [iske liye mujhe ek Login page banana parega,jo ham component folder ke andar banayenge]
    {
      path: '/signup',
      element: <Signup/>
    },
    //ye sab pura client/user side ke liye tha(ki kon se route pe kon sa component/page hai)  =< ki kon se route pe jaayenge toh kon sa page khulega

    //admin ke liye yaha se start hoga,  [ki admin kon se route pe jaayega toh kon sa page khulega(admin ko sirf do page ki jarurat hai Companies & Jobs),toh uske liye routes]
    {
      path: "/admin/companies", //The '/admin/companies' path renders the <Companies/> component.
      element:<ProtectedRoute><Companies/></ProtectedRoute>
       // '/admin/companies' path(route) par jaane par <Companies/> component(page) dikhega [iske liye mujhe ek Companies page banana parega,jo ham component folder ke andar banayenge]
    },
    {
      path: "/admin/companies/create",   // iss => /admin/companies/create  route pe jane par CompanyCreate par chale jaayenge [jab new company button par click karenge toh ye route open hoga,jaha pe ham company create karenge]
      element: <ProtectedRoute><CompanyCreate /></ProtectedRoute>
    },
    {
      path: "/admin/companies/:id",   // iss => /admin/companies/:id  route pe jane par CompanySetup par chale jaayenge [jab continue par click karenge toh ye route open hoga,jaha pe ham company setup(update or change) karenge]
      element: <ProtectedRoute><CompanySetup /></ProtectedRoute>
    }, //company register hone par iss route pe chale jaayenge

    {//ye Jobs wali route hai[jab koi iss route pe aayega toh Jobs page khulega,Jobs wale link ko click karne par]
      path: "/admin/jobs",   // iss => /admin/companies/:id  route pe jane par CompanySetup par chale jaayenge [jab continue par click karenge toh ye route open hoga,jaha pe ham company setup(update or change) karenge]
      element: <ProtectedRoute><AdminJobs /></ProtectedRoute>
    }, 
    {
      path: "/admin/jobs/create",
      element: <ProtectedRoute><PostJob /></ProtectedRoute>
       // ya aapka job create component jo bhi naam rakhein
    },//iss path('/admin/jobs/create') par koi aayega to ye PostJob page(job create/register karne ke liye) khulega)  [jab AdminJobs pe New Jobs button par click karega toh ye PostJob(create job) wala page khulega]
    {
      path: "/admin/jobs/:id/applicants",
      element: <ProtectedRoute><Applicants /></ProtectedRoute>
       // ya aapka job create component jo bhi naam rakhein
    },//iss path('/admin/jobs/:id/applicants') par koi aayega to ye Applicant wala  page pe chala jaayega(aaplicants ko dekhne ke liye ki kis-kis applicant ne iss job ko apply kiya hai)
   
])
//abb ham chahte hai agar ham '/login' route par jaaye,to login page dikhe => iske liye (ham react-router-dom ko set kar lenge usse pahle)

  {/*ye router provider ka kaam hai ki ye appRouter ko provide karega,aur ye appRouter ke andar jo bhi route hai uske hisab se page dikha dega*/}
    // RouterProvider  => ye react-router-dom se aayega(or iske andar router me aap jo appRouter banaye hai,wo daal do)
function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`${USER_API_END_POINT}/getprofile`, {
          withCredentials: true
        });
        if (res.data.success) {
          dispatch(setUser(res.data.user));
        }
      } catch (error) {
        console.log("User not logged in or session expired", error);
      }
    };

    fetchUser();
  }, [dispatch]);

  return (
    <RouterProvider router={appRouter} />
  )
}

export default App


// <Navbar/> =>yaha Navbar ko import kar liya hai


//createBrowserRouter => ye ek function hai jo react-router-dom se aata hai,aur ye ek router create karne ke liye use hota hai. 
// Ye ek array leta hai jisme route objects hote hai. Har route object me path aur element properties hoti hai. Path define karta
// hai ki URL kaunsa hoga, aur element define karta hai ki us URL par kaunsa React component render hoga.
