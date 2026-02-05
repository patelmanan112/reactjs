import React from 'react'
import { useEffect, useState } from 'react'
import './Recipe.css'

export default function Recipe() {
  const [value, setValue] = useState([]);
  useEffect(() => {
    fetch("https://dummyjson.com/recipes")
      .then((res) => res.json())
      .then((data) => {
        console.log(data.recipes);
        setValue(data.recipes.slice(0, 6))



      })
  }, [])

  if (!value) {
    return <h2>Loading...</h2>
  }
  return (

    <div className='mainRecipe'>
      {
        value.map((element) => (
          <div className="containerRecipe" key={element.id}  >

            <img src={element.image} alt="" className="recipe" />
            <h2>{element.name}</h2>
            <h3>{element.cuisine}</h3>
            {/* <p>{element.difficulty}</p> */}

          </div>
        ))
      }
    </div>
  )
}
