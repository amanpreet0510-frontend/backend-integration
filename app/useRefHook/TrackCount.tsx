'use client';
import React, { useState, useEffect, useRef } from 'react';

const TrackCount = () => {
    const [count, setCount] = useState(0);
    const RefCount = useRef(0);

    useEffect(() => {
        RefCount.current = RefCount.current + 1
    })
    return (
        <>
            <div className='p-20'>
                <button onClick={() => { setCount(count + 1) }}>+</button>
                <p>{count}</p>
                {RefCount.current}
            </div>
        </>
    )
}
export default TrackCount;