"use client";
import React, { useContext } from 'react';
import {AuthContext} from "@/Context/AuthContext";


const Dashboard = () => {

  const context=useContext(AuthContext);
   if (!context) {
    return <p>No Auth Provider Found</p>;
  }
  const {user,login,logout}=context;

  return (
    <>
    <div className='p-10 m-5'>
    <h1 className='text-2xl bold'>{user?.user}</h1>
    <button className='bg-green-300' onClick={()=>login("")}>Login</button>
    <p>{user?.login}</p>
    <button className='bg-red-300 ' onClick={logout}>Logout</button>
    <p>{user?.logout}</p>
    </div>
    </>
  )
}

export default Dashboard;