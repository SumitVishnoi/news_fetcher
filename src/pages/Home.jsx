import React, { useContext } from 'react'
import Content from '../components/Content'
import { NewsContext } from '../context/NewsContext'

const Home = () => {
  const {news, loading} = useContext(NewsContext)
  return (
    <div className='grid grid-cols-1 md:grid-cols-4 gap-4 w-full p-10'>
        {news.map((data, index)=> (
          <Content key={index} data={data}/>
        ))}
    </div>
  )
}

export default Home