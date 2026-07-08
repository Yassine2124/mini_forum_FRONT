import { createContext, useContext, useState } from "react";

export const AuthContext=createContext({})

export const AuthtProvider=({children})=>{
    const [user,setUser]=useState({})
    const [token,_setToken]=useState(localStorage.getItem('access_token'))
    const setToken=(token)=>{
        if(token){
            localStorage.setItem('access_token',token)
        }else{
            localStorage.removeItem('access_token')
        }
        _setToken(token)
    }
    return <AuthContext.Provider value={{ user,setUser,token,setToken }}>
        {children}
    </AuthContext.Provider>
}
export const useAuth=()=>useContext(AuthContext)