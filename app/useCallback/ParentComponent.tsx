'use client';
import React, { useState, useCallback } from 'react';
import ChildComponent from './ChildComponent';

const MemoizeFunction = () => {

    const [count, setCount] = useState(0);

    const handleClick=useCallback(()=>{
        console.log("clicked");
    },[])

     console.log('Parent rendered')


    return (
        <>
            <div className='flex justify-center'>
                <div>
                <h1>useCallbackHook example</h1>
                    <button onClick={()=>setCount(count+1)}>+</button>
                    <p>{count}</p>
                   <ChildComponent onHandleClick={handleClick}/>
                </div>
            </div>
        </>
    )
}

export default MemoizeFunction;