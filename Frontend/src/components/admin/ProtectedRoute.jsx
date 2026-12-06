import { useEffect } from "react";
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom";

const ProtectedRoute = ({children})=>{
    const {user}=useSelector(store=>store.auth);
    const navigate=useNavigate();

    useEffect(()=>{
        if(user==null || user.role!='recruiter'){
            navigate("/");//agar user student hai to Home page pe leke jaao('/'route par)
        }
    })
  return (
    <>
    {children}
    </>
  )
}

export default ProtectedRoute
