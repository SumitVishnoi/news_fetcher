import React, { useContext, useState } from 'react'
import { NewsContext } from '../context/NewsContext'

const Category = () => {
  const {fetchNews} = useContext(NewsContext)
    let categories = ["General", "World", "Nation", "Business", "Technology", "Entertainment", "Sports", "Science", "Health"]

    const handleClick = async (e)=> {
      const cat = e.target.value
      await fetchNews(cat)
    }
  return (
    <div className='flex justify-center items-center gap-2 overflow-x-auto w-full p-3 sticky top-15 z-10 bg-base-100'>
        {categories.map((news, index)=> (
            <button key={index} onClick={handleClick} value={news} className="btn btn-primary">{news}</button>
        ))}
    </div>
  )
}

export default Category