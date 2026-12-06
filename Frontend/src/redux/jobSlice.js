//abb job ke regarding jitne bhi data rakhna hai,uske liye mai ek alag slice banaunga => jobSlice.js

import { createSlice } from "@reduxjs/toolkit"; //createSlice aa gaya, uske baad ham kya karenge

const jobSlice=createSlice({//yaha jobSlice ctrate karenge, & yaha pe sabse pahle name of slice(job),uske baad iski initialState me allJobs rakh denge (kyonki mujhe saari jobs rakhni hai)
    name: "job",
    initialState:{
        allJobs:[], //initially empty[] array hogi  (kyonki arr ke form me rakhni hoti hai chizo ko toh tum empty arr[] rakh sakte ho)
        allAdminJobs:[], //waise hi apne pass allAdminJobs bhi hoga,or initially ye bhi empty arr[] hoga
        singleJob:null,
        searchJobByText:"",//compamny slice me ek aur initial state banaunga(searchJobByText), [search filter by name ke liye] [job slice me kyonki ye filter box job se related hai]
        allAppliedJobs:[],
        searchedQuery:"",
    }, //aur iski initial value empty string "" rakhunga kyonki yaha string aayega
    reducers:{//uske baad reducers,& uske andar actions hote hai,(isko ham dispatch karte hai)
        //actions
        setAllJobs:(state,action)=>{
            state.allJobs=action.payload;
        },
        setSingleJob:(state,action)=>{
            state.singleJob=action.payload;
        },
        setAllAdminJobs:(state,action)=>{
            state.allAdminJobs=action.payload;
        },
        setSearchJobByText:(state,action)=>{
            state.searchJobByText=action.payload;
        },
        setAllAppliedJobs:(state,action)=>{
            state.allAppliedJobs=action.payload;
        },
        setSearchedQuery:(state,action)=>{
            state.searchedQuery=action.payload;
        }
    }
});

export const {setAllJobs,setSingleJob,setAllAdminJobs,setSearchJobByText,setAllAppliedJobs,setSearchedQuery}=jobSlice.actions;
export default jobSlice.reducer;

//mere ko get karni hai saari Jobs       [jaise hi Home page par aayenge mujhe get karni hai saari Jobs(sari latest Jobs)]

//means Home page par hi get karni hai sabhi Jobs ko    [jaise hi ham login karte hai ham Home page par aa jate hai,aur Home page par saari jobs get karni hai,matlab dikhani hai]
//toh iske liye ham custom hook create karte hai (useGetAllJobs.jsx)



//Redux Toolkit mein slice (createSlice) isliye use karte hain taaki aapke app ki state, reducer functions, aur actions ek hi jagah clean 
// aur organized tareeke se ban sakein—bina purane Redux ke extra boilerplate code (jaise alag actionTypes constants aur switch-case 
//reducers) likhe.