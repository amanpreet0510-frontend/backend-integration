"use client";
import React,{useRef,useEffect} from 'react';

const FocusInput = () => {
const inputRef = useRef(HTMLInputElement)

useEffect(() => {
    inputRef.current?.focus()
}, [])

  return (
    <>
    <div>
    <h2>Focus Input on page render</h2>  
    <input ref={inputRef}  style={{border:"2px solid black",margin:"5px",padding:"5px"}} />
    </div>
    </>
  )
}

export default FocusInput;