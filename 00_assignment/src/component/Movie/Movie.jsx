import React, { useState } from 'react'
import { useEffect } from 'react'
import './Movie.css'

export default function Movie() {
  var [obj, setVirtual] = useState(null);
  useEffect(() => {
    fetch("https://jsonfakery.com/movies/paginated")
      .then((res) => res.json())
      .then((data1) => {
        setVirtual(data1.data);
        // console.log(data1.data);


      })
  }, [])
  if(!obj){
    return <h2>Loadding...</h2>
  }
  return (
    <div className='contain'>
      {obj.map((value) => (
      <div className="main">
          {/* <img src={`https://image.tmdb.org/t/p/w500${value.poster_path}`} alt="" /> */}
          <img src={value.backdrop_path} alt="" className='imageAll'/>
        <h2>{value.original_title}</h2>
        <h3>Language : {value.original_language}</h3>
      </div>
      ))}
    </div>
  )
}
