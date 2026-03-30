'use client';
import React, { useState, useEffect } from 'react'

const Pagination = () => {

  const [blogs, setAllBlogs] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [debounceSearch, setDebounceSearch] = useState('');

  const limit = 9;
  useEffect(() => {
   const controller = new AbortController();


    const fetchblog = async () => {
      await new Promise((res) => setTimeout(res, 3000))
    const res = await fetch(`https://dummyjson.com/posts/search?q=${search}&limit=10&skip=${page * 10}`, { signal: controller.signal })
    const data = await res.json();
    setAllBlogs(data.posts)
  }
    fetchblog()
    return () => {
    controller.abort() 
  }
  }, [debounceSearch,page])

  console.log('blogs', blogs)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceSearch(search)
      setPage(1)
    }, 0)

    return (() => clearTimeout(timer))
  }, [search])

  const filteredBlogs = blogs.filter((blogs: any) =>
    blogs.title.toLowerCase().includes(debounceSearch.toLowerCase())
  )
  
  const start = (page - 1) * limit;
  const currentBlogs = filteredBlogs.slice(start, start + limit);

  
  const TotalPages =Math.floor(blogs.length / limit)
  
console.log("debounceSearch:", debounceSearch)

  return (
    <>
      <p>Search</p>

      <input className='border-2' value={search} onChange={(e) => setSearch(e.target.value)} />
      {currentBlogs.map((item) =>
      (<>
        <div>
          <p key={item.id}>{item.title}</p>
        </div>
      </>)
      )}
      <div className='flex flex-col'>
        <button onClick={() => setPage(page - 1)}>previous</button>
        <button onClick={() => setPage(page + 1)}>next</button>
      </div>
      <h2 className='text-black'>TotalPages:{TotalPages}</h2>

    </>
  )
}

export default Pagination;