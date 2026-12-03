import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Toaster } from './components/ui/sonner'
import { Provider } from 'react-redux'
import store from './redux/store'
import { persistStore } from 'redux-persist'
import { PersistGate } from 'redux-persist/integration/react'


const persistor = persistStore(store)//persistor banaunga toh,const persistor equal to persistStore() & iske andar uss store ko pass kar dunga

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}> {/*PersistGate ke andar sabse pahle loading kar denge null,& uske baad persistor me apna persistor daal dunga */}
        <App />           {/* & iss App ko uske andar leke aa jao(matlab rap kar do persistor me) => toh ye persist ho jaayega */}
      </PersistGate>
      <Toaster/>
    </Provider>
  </StrictMode>,
)

//hamara jo APP hai na(main ke andar),usko wrap karna hai apne Redux se(apne store se) toh uske liye we want provider
//iss App ko uske(provider ke) andar daalunga,aur yaha pe store ko connect kar dunga (ek store variable me) provider ke andar



// <Toaster/> ek UI component hai jo app mein toast notifications (chote pop-up alerts/messages) dikhane ka kaam karta hai.

//Kaam Kya Karta Hai: Jab user koi action perform karta hai—jaise Login Successful, Job Applied Successfully, ya Password Incorrect Error—tab screen ke corner mein ek chota message box pop up hota hai. Ussi notification UI ko render karne ke liye <Toaster/> component use hota hai.

//Shadcn UI / Sonner Library: Aapke project mein yeh sonner ya shadcn/ui library se aara ha hai (import { Toaster } 
//from './components/ui/sonner')

//main.jsx mein global placement:
//Isse main.jsx ya App.jsx mein top level par ek hi baar place kar diya jata hai taaki poori application mein kahin se bhi toast
//  trigger hone par notification screen par dikh sake.   Components mein call karna (toast() function):Aap kisi bhi
//  component (jaise Login ya Signup form) ke andar bas toast() trigger karte hain: