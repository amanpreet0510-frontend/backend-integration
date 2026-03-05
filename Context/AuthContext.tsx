"use client";
import React,{useState,createContext} from 'react'

const AuthContext = createContext(null);

const AuthProvider = ({ children }: { children: React.ReactNode }) => {

    const[user,setUser]=useState<any|null>(null);

    const login=(userData:any)=>{
        setUser(userData);
    }

    const logout=()=>{
        setUser(null);
    }


  return (
    <>
    <AuthContext.Provider value={{user,login,logout}}>
      {children}
    </AuthContext.Provider>
    </>
  )
}

export default AuthContext