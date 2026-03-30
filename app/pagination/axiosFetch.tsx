'use client';
import React, { useState, useEffect } from 'react'
import axios from 'axios';

const Pagination = () => {

  const [blogs, setAllBlogs] = useState([]);
  const [page, setPage] = useState(1);

  const [search, setSearch] = useState('');
  const [debounceSearch, setDebounceSearch] = useState('');


  const limit = 9;

  const fetchblog = async () => {
  const res= await axios.get("https://jsonfakery.com/blogs")
  setAllBlogs(res.data)
  }
    

  useEffect(() => {
    fetchblog()
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceSearch(search)
      setPage(1)
    }, 500)

    return (() => clearTimeout(timer))
  }, [search])

  const filteredBlogs = blogs.filter((blogs: any) =>
    blogs.title.toLowerCase().includes(debounceSearch.toLowerCase())
  )  
  
  const start = (page - 1) * limit;
  const currentBlogs = filteredBlogs.slice(start, start + limit);

  
  const TotalPages =Math.floor(blogs.length / limit)
  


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