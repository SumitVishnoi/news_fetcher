import React, { useContext } from 'react'
import { NewsContext } from '../context/NewsContext';

const Content = ({data}) => {
  if(data.urlToImage === null) return;

  const {theme} = useContext(NewsContext)
  return (
    <div>
        <div className={`card bg-base-300 shadow-sm h-full`}>
  <figure>
    <img
      className='object-contain aspect-video'
      src={data?.urlToImage}
      alt="Shoes" />
  </figure>
  <div className={`card-body ${theme ? "bg-[white] text-black shadow-md shadow-zinc-600" : "bg-base-300"}`}>
    <h2 className="card-title line-clamp-2">{data?.title}</h2>
    <p className='line-clamp-3'>{data?.description}</p>
    <div className="card-actions justify-end">
      <button className={`btn badge-outline ${theme && "text-white"}`} onClick={()=> window.open(data?.url)}>Read More</button>
    </div>
  </div>
</div>
    </div>
  )
}

export default Content


