//ADVANCE LEVEL
//This example of useMemo hook to memoize the heavy calculation so that if anything change on page this function not  calculate on every page render

'use client';
import React, { useState, useMemo } from 'react'

const HeavyComputation = () => {

    const [num, setNum] = useState(0);
    const [theme, setTheme] = useState(false);

    const heavyComputation = (n: number) => {
        for (let i = 0; i < 100; i++) {
            return (n * 2)
        }
    }
    const result = useMemo(() => { return heavyComputation(num) }, [num]);

    const style = {
        background: theme ? "black" : "gray",
        color: theme ? "gray" : "black"
    }
    return (
        <>
            <div className='p-5 flex justify-center'>
                <div>
                    <div>
                        <h1>UseMemo Hook example</h1>
                    </div>
                    <div className='flex'>
                        <p>{num}</p>
                        <button onClick={() => { setNum(num + 1) }}>+</button>

                    </div>
                    <p>{result}</p>
                    <div>
                        <button style={style} onClick={() => setTheme(!theme)}>Change Theme</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default HeavyComputation;