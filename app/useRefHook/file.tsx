'use client';
import React, { useState, useRef, useEffect } from 'react'



const File = () => {

  const [name, setName] = useState("abc");
  const RefName = useRef('');


  useEffect(() => {
    RefName.current = name;
  }, [name])


  return (
    <>
      <div className='ps-20'>
        <p>Storing Prevous name</p>
        <h1>{name}</h1>
        <h2>{RefName.current}</h2>
        <button onClick={() => setName('aman')}>+</button>
        <button onClick={() => setName('niku')}>+</button>

      </div>
    </>
  )
}

export default File;



