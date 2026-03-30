"use client";
import React,{useState,createContext} from 'react'

type User = {
  user: string;
  login?:string;
  logout?:string;
};

type AuthContextType = {
  user: User | null;
  login: (name: string) => void;
  logout: () => void;
};


export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {

    const[user,setUser]=useState<User | null>(null);

    const login=(user:string)=>{
      const time = new Date().toLocaleTimeString();
      console.log(`user logged in time ${time}`)
        setUser({user,login:time});
    }

    const logout = () => {
      const time = new Date().toLocaleTimeString();
    
      setUser((prev) =>
        prev
          ? {
              ...prev,
              logout: time,
            }
          : null
      );
    };


  return (
    <>
    <AuthContext.Provider value={{ user,login,logout}}>
      {children}
    </AuthContext.Provider>
    </>
  )
}

export default AuthContext;