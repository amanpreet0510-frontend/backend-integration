//basic example
"use client";
import React, { useReducer } from 'react'



const ReducerHook = () => {
const initialState = { count: 1 };

function reducer(state: { count: number }, action: { type: string }): { count: number } {
switch (action.type) {
  case 'increment':{
    return {count:state.count+1}; }
  
  case 'decrement':{
    return {count:state.count-1}; }
  
  case 'reset':{
    return {count:0}; }
  default:
    return {count:state.count}  ; 
}}

const [state, dispatch] = useReducer(reducer, initialState);
return(

<>
<button style={{backgroundColor: 'green'}} onClick={() => dispatch({ type: 'increment' })}>+</button>
<button onClick={() => dispatch({ type: 'decrement' })}>-</button>
<button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
<p>Count: {state.count}</p>
  </>
)
}

export default ReducerHook;













