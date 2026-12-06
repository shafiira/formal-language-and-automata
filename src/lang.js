import {createContext,useContext} from 'react'
export const Ctx=createContext({lang:'id',done:[],mark(){}})
export const useApp=()=>useContext(Ctx)
export const useL=()=>{const {lang}=useContext(Ctx);return x=>Array.isArray(x)?x[lang==='id'?0:1]:x}
