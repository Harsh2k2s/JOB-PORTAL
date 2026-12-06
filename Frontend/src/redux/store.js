import { combineReducers, configureStore } from "@reduxjs/toolkit";
import authSlice from "./authSlice"
import jobSlice from "./jobSlice"
import companySlice  from "./companySlice";
import applicationSlice from "./applicationSlice";
import {
    persistReducer,
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
} from 'redux-persist'
import storage from 'redux-persist/lib/storage'

const resolvedStorage = storage?.default || storage;

const persistConfig = {
  key: 'root',
  version: 1,
  storage: resolvedStorage,
}

//abb mere ko yaha pe rootReducer leke aana hai,combineReducers ke through,toh abb combineReducers() ke andar ek object pass karte hai{} jaise auth & job
const rootReducer=combineReducers({
    auth:authSlice,//auth store me loading naam ka state hai(auth slice me)  [auth me authSlice aayega]
    job: jobSlice, //abb jobSlice ko provide karo apne store me   [job ke andar jobSlice]   [abb mere ko get karni hai saari Jobs]
    company: companySlice,//yaha pe company me companySlice provide kara denge
    application:applicationSlice,
})

const persistedReducer = persistReducer(persistConfig, rootReducer)

// npm i redux-persist => baar baar data refresh ho jaa raha hai(agar back jaate hai toh,ya fir se login karte hai to), to isko thik karne
// ke liye apne store ko persist kar dunga


const store=configureStore({// configStore() => ka simple kaam hai,aapke jo bhi slice hai,usko yaha pe connect karna,
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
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