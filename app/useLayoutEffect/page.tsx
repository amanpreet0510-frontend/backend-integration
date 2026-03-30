'use client'
import React,{useState,useLayoutEffect} from 'react';

const UseLayoutEffect = () => {

const[count,setCount]=useState(0);

console.log('component')

useLayoutEffect(()=>{
console.log("uselayout effect")
},[])

  return (
    <>
    <h1>useLayoutEffect Example</h1>
    <div className='flex justify-center'>
    <p>{count}</p>
    <button onClick={()=>setCount(count+1)}>+</button>  
    </div>    
    </>
  )
}

export default UseLayoutEffect