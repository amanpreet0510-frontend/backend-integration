"use client";
import React,{useState,useEffect,useRef} from "react"; 


const UseRefHook = () => {

const[count,setCount]=useState(0)   
const storeValue=useRef(0);



useEffect(() => {
    storeValue.current=count;
}, [count])


  return (
    <>
    <div style={{padding:"55px",}}>
        <h1 style={{fontSize:"20px"}}>Storing Previous Value</h1>
<p>value{count}</p>
<p>previousValue{storeValue.current}</p>
<button onClick={((e)=>{setCount(count+1)})} >+</button></div>
    </>
  )
}

export default UseRefHook