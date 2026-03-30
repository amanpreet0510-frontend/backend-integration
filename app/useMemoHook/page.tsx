//INTERMEDIATE LEVEL
// this example of useMemoHook is related to memoize value so that on every search input page not re-render.

'use client';
import React, { useState, useMemo } from 'react';


const UseMemoHook = () => {

    const users = ["john", "alex", "rachel", "joey", "phoebe"];
    const [search, setSearch] = useState("");
    const[count,setCount]=useState(0)

    const filteredUsers = useMemo(() => {    
        return users.filter((user) => user.toLowerCase().includes(search.toLowerCase()))
    }, [users, search])

    return (
        <>
            <div className='p-20'>
                <input className='bg-gray-100 border' onChange={(e) => setSearch(e.target.value)} />
                {filteredUsers.map((item, index) => {
                    return <p key={index}>{item}</p>
                })}
                <button onClick={()=>setCount(count+1)}>+</button>
            </div>
        </>
    )
}

export default UseMemoHook;