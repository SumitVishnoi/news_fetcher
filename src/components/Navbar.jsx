import React, { useContext, useEffect, useState } from 'react'
import { MdLightMode } from "react-icons/md";
import { NewsContext } from '../context/NewsContext';
import { MdDarkMode } from "react-icons/md";

const Navbar = () => {
  const {theme, setTheme, fetchNews} = useContext(NewsContext)

  let timer = null;
  const searchNews = (e) => {
    const searchValue = e.target.value
    if(!searchValue) return;

    clearTimeout(timer);

    timer = setTimeout(()=> {
      fetchNews(searchValue)
    }, 1000)
  }

  return (
    <div className='md:px-10 bg-base-300 sticky top-0 z-10'>
      <div className="navbar shadow-sm">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">News</a>
  </div>
  <div className="flex items-center gap-2">
    <input type="text" placeholder="Search" onChange={searchNews} className="input input-bordered w-24 md:w-auto" />
    <div className="dropdown dropdown-end">
        <button onClick={()=> setTheme(prev=>!prev)} className="rounded btn cursor-pointer p-1.5 border-2 border-[#464E58] flex justify-center items-center">
          {theme ? <MdLightMode className='w-8 h-6'/>: <MdDarkMode className='w-8 h-6'/>}
        </button>
    </div>
  </div>
</div>
    </div>
  )
}

export default Navbar