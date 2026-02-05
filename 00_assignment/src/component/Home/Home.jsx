import React from 'react'
import './Home.css'
import { Link } from 'react-router-dom'
export default function Home() {
    // useEffect(()=>{
    
    //   }, [])
  return (
    <div className="allBox">
        <div className="box one">
          <img src={"https://media.istockphoto.com/id/996699224/photo/assorted-indian-food-for-lunch-or-dinner-rice-lentils-paneer-dal-makhani-naan-chutney-spices.webp?a=1&b=1&s=612x612&w=0&k=20&c=6lKwTIL3fM312lY8g_gN2gn-H5dp0lnuxtn2tjc0U2s="} className='foodImage1' alt="" />
          <h2>Food</h2>
          <Link to='/food'><button>Click Me</button></Link>
        </div>
        <div className="box two">
          <img src={"https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW92aWV8ZW58MHx8MHx8fDA%3D"} className='foodImage1' alt="" />
          <h2>Movie</h2>
           <Link to='/movie'><button>Click Me</button></Link>
        </div>
        <div className="box three">
          <img src={"https://images.unsplash.com/photo-1601315379734-425a469078de?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fHJlY2lwZXxlbnwwfHwwfHx8MA%3D%3D"} className='foodImage1' alt="" />
          <h2>Recipe</h2>
          <Link to='/recipe'><button>Click Me</button></Link>
        </div>
        <div className="box four">
          <img src={"https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fHByb2R1Y3R8ZW58MHx8MHx8fDA%3D"} className='foodImage1' alt="" />
          <h2>Product</h2>
          <Link to='/product'><button>Click Me</button></Link>
        </div>
      </div>
  )
}
