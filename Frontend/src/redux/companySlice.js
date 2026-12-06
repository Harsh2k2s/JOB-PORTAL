import { createSlice } from "@reduxjs/toolkit";

//yaha company Slice banayenge,& company Slice banane ke liye createSlice() ko call karenge
const companySlice=createSlice({ // slice ka name hai company,& uski initial state ,& iske baad reducers aa jaayega jitne bhi hai reducers(& reducers ke andar actions hote hai)
    name:"company",
    initialState:{
        singleCompany:null, //initialState hogisingleCompany & isme initially null aayega kyonki isme ek object aayega
        companies:[],//toh abb redux me company ka ek naya state set karna parega,companies (& ye initially empty arr hogi)
        searchCompanyByText:"", //compamny slice me ek aur initial state banaunga(searchCompanyByText), [search filter by name ke liye] [company slice me kyonki ye filter box company se related hai]
    }, //aur iski initial value empty string "" rakhunga kyonki yaha string aayega
    reducers: {
        //actions:
        setSingleCompany:(state,action)=>{
            state.singleCompany=action.payload;
        },
        setCompanies:(state,action)=>{
            state.companies=action.payload;
        },
        setSearchCompanyByText:(state,action)=>{
            state.searchCompanyByText=action.payload;
        }
    }
});

export const {setSingleCompany,setCompanies,setSearchCompanyByText}=companySlice.actions; //yaha pe setSingleCompany ko export bhi karna parega,is equal to apne pass jo companySlice hai & uska actions
export default companySlice.reducer; //& uske sath-sath mujhe reducers ko bhi export karna hoga [toh jo companySlice hai uske reducer ko export karna hai]

//& abb isko provide karna hai store ke andar:(iss companySlice ko)


//action.payload => ka matlab hai woh data jo aap dispatch() ke andar bhejte hain Redux store ki state update karne ke liye.

//Jab aap CompanyCreate.jsx mein API call ke baad yeh likhte hain: => dispatch(setSingleCompany(res.data.company));

//To Redux Toolkit automatically ek action object banata hai:
//  {
//     type: "company/setSingleCompany",
//     payload: res.data.company   // <-- Jo data aapne bracket () ke andar pass kiya
//  }

//  setSingleCompany: (state, action) => {
//      state.singleCompany = action.payload;
//  }


/*
action: => Poora message/object hai jo Redux ko batata hai ki kya karna hai (type) aur kis data ke saath karna hai (payload).

action.payload: => Us message ke andar rakha hua actual data (jaise res.data.company object, jisme company ka _id, name, userId wagairah hota hai).

state.singleCompany = action.payload: => Store mein pehle jo singleCompany: null tha, uski jagah ab woh company object save ho jaata hai.

Ek line mein: dispatch(fn(X)) mein jo X aap pass karte hain, wahi reducer ke andar action.payload ban kar milta hai.

 dispatch(setSingleCompany(res.data.company)) 
*/



/*
Yeh companySlice company ka data (singleCompany: null se shuru hokar) Redux store mein rakhne aur setSingleCompany action ke zariye 
(action.payload se) update karne ke liye banaya gaya hai. createSlice state, action, aur reducer ko ek jagah rakhta hai taaki alag-alag 
components company ka data aasaani se share aur use kar sakein. Export kiye gaye action ko components dispatch karte hain aur default 
reducer ko store.js mein joda jaata hai.

*/
