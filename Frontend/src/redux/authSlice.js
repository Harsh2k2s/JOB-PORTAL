import { createSlice } from "@reduxjs/toolkit";
//yaha auth naam ke slice banaya
const authSlice=createSlice({
    name:"auth",
    initialState:{//initially loading false hoti hai
        loading:false,//yaha ham ek loading naam ka state banaye(jiski initial value false hai), [jab tum login ya signup karne jaaoge toh loading dikhana hai,ki loading state ki value abhi kya hai]
        user:null//isme user rakh dunga,initially user null rahega  [means apne state me user rakh dunga]
    },//initially loading false hi rahta hai(jab ham login ya signup form nahi bhare hote hai)
    reducers:{
        //actions
        setLoading:(state,action)=>{//isme setLoading ek function banaye hai(iss loading state ke liye)
            state.loading=action.payload;//hamare auth slice ke loading state ke andar aa jaayega jo bhi ham value 
        },//action(iss setLoading function) ko call karte time daalenge,state ko change karne ke liye wo value iss state(loading) me aa jaayega
        setUser:(state,action)=>{ //jaise hi user Login karega,toh user me tum kar sakte ho setAuthUser me
            state.user=action.payload;
        } 
    }
})

export const {setLoading,setUser}=authSlice.actions;//iss authSlice ke actions(functions) ko export kar diye
export default authSlice.reducer;//iss authSlice ke reducer ko export kar diye

//abb apne auth slice ko apne store me connect kar sakte hai