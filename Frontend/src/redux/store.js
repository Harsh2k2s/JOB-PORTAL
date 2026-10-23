import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./authSlice"
const store=configureStore({// configStore() => ka simple kaam hai,aapke jo bhi slice hai,usko yaha pe connect karna,
    reducer:{
        auth:authSlice,//auth store me loading naam ka state hai(auth slice me)
    }
});
export default store;

//abb apne auth slice ko apne store me connect kar sakte hai(ham apne slice ko store me connect karte hai through configureStore())
//& iske andar reducer me apne authSlice ko connect kar diya aur isko ek variable auth me daal diya access karne ke liye


//auth aapki Redux Store ki Main Global State Key hai.
//Jab aap app mein kisi bhi component (jaise Navbar ya Home) se Redux ka data nikaloge, toh aap useSelector se iss auth ko target karoge:



// configStore() => ka simple kaam hai,aapke jo bhi slice hai,usko yaha pe connect karna,

//abb jo aapke slice hai,jab aap usko yaha pe connect karoge(store me),toh connect karte samay yaha pe ek naam doge(let auth)
//this auth store is for authSlice


//mai chahta hu login page par login kare,toh jab tak login nahi ho jaayega  tabtak ye loading(state) chalta rahe(toh loading mujko chahiye jab tak login nahi ho jaaye)