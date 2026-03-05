"use client";
import React,{useState,useEffect,useRef} from 'react'



const Timer = () => {
const [count,setCount]=useState(0)
const currentValue= useRef<ReturnType<typeof setInterval> | null>(null);


const startTimer=()=>{
    console.log("clicked")
 currentValue.current= setInterval(() => {
    setCount((prevcount)=>prevcount+1)
    currentValue.current=null;
  }, 1000);
}

const endTimer=()=>{
    console.log("clickedtimer")
    if(currentValue.current!==null){
clearInterval(currentValue.current)
currentValue.current=null;
}}


  return (
    <>
    <div style={{padding:"50px"}}>
    <p>{count}</p>
    <button style={{border:"2px solid black"}} onClick={startTimer}>Start Timer</button>
    <button style={{border:"2px solid black"}} onClick={endTimer}>End Timer</button>
    </div>
    </>
  )
}

export default Timer