'use client';
import React, { useRef, useLayoutEffect, useState } from 'react';


const UiFlickerEx = () => {

  const widthRef = useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = useState<number>(0);

  useLayoutEffect(() => {
    if (widthRef.current) {
      const newWidth = widthRef.current.offsetWidth;

      setWidth((prev) => (prev !== newWidth ? newWidth : prev));
    }
  }, []);

  return (
    <>
      <div>
        UI FLICKER EXAMPLE
        <div ref={widthRef} style={{ width: "50px", backgroundColor: 'green' }}>
          box
          <p>width:{width}</p>
        </div>
      </div>
    </>
  )
}

export default UiFlickerEx