import { useEffect, useState } from 'react';
import React from 'react'
export default function Food() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
      .then(res => res.json())
      .then(json => {
        setData(json.categories);
      });
  }, []);

  if (!data) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className='contain'>

      {data.map((se) => (
        <div className='mainFood'>
          <img src={se.strCategoryThumb} alt="" width="200" />
          <h2>{se.strCategory}</h2>
          {/* <p>{se.strCategoryDescription}</p> */}
          </div>
      ))}

    </div>
  );
}
