import { createContext, useContext, useState } from "react";

export const ResponseContext=createContext({})
export const ResponseProvider=({children})=>{
    const [responseCounter,setResponseCounter]=useState(0)
    const refreshResponseAdd=()=>{
        setResponseCounter(c=>c+1)
    }

    return <>
        <ResponseContext.Provider value={{responseCounter,refreshResponseAdd}}>
            {children}
        </ResponseContext.Provider>
    </>
}
export const useResponse=()=>useContext(ResponseContext)