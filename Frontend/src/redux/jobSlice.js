//abb job ke regarding jitne bhi data rakhna hai,uske liye mai ek alag slice banaunga => jobSlice.js

import { createSlice } from "@reduxjs/toolkit"; //createSlice aa gaya, uske baad ham kya karenge

const jobSlice=createSlice({//yaha jobSlice ctrate karenge, & yaha pe sabse pahle name of slice(job),uske baad iski initialState me allJobs rakh denge (kyonki mujhe saari jobs rakhni hai)
    name: "job",
    initialState:{
        allJobs:[], //initially empty[] array hogi  (kyonki arr ke form me rakhni hoti hai chizo ko toh tum empty arr[] rakh sakte ho)
        singleJob:null,
    },
    reducers:{//uske baad reducers,& uske andar actions hote hai,(isko ham dispatch karte hai)
        //actions
        setAllJobs:(state,action)=>{
            state.allJobs=action.payload;
        },
        setSingleJob:(state,action)=>{
            state.singleJob=action.payload;
        }
    }
});

export const {setAllJobs,setSingleJob}=jobSlice.actions;
export default jobSlice.reducer;

//mere ko get karni hai saari Jobs       [jaise hi Home page par aayenge mujhe get karni hai saari Jobs(sari latest Jobs)]

//means Home page par hi get karni hai sabhi Jobs ko    [jaise hi ham login karte hai ham Home page par aa jate hai,aur Home page par saari jobs get karni hai,matlab dikhani hai]
//toh iske liye ham custom hook create karte hai (useGetAllJobs.jsx)