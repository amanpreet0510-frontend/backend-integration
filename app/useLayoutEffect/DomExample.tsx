'use client';
import React, { useRef, useLayoutEffect, useEffect } from 'react';

const DomExample = () => {
    const refHeight = useRef<HTMLDivElement | null>(null);

    console.log('component render')

    useLayoutEffect(() => {
        console.log('uselayoutEffect')
        if (refHeight.current) {
            const height = refHeight.current.offsetHeight;
            console.log("height", height)
        }
    }, [])

    useEffect(() => {
        console.log('useEffect')
    }, [])
    return (
        <>
            <div>
                <div ref={refHeight} style={{ height: "50px", backgroundColor: "blue" }}>box</div>
            </div>
        </>
    )
}

export default DomExample