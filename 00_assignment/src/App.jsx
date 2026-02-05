import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './component/Home/Home.jsx'
import Movie from './component/Movie/Movie.jsx'
import Recipe from './component/Recipe/Recipe.jsx'
import Food from './component/Food/Food.jsx'
import Product from './component/Product/Product.jsx'
import { Link } from "react-router-dom"
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <div className="navBar">
          <Link to="/home"><h1>Home</h1></Link>
          <Link to="/food"><h1>Food</h1></Link>
          <Link to="/movie"><h1>Movie</h1></Link>
          <Link to="/recipe"><h1>Recipe</h1></Link>
          <Link to="/product"> <h1>Product</h1></Link>
        </div>
        <Routes>
          <Route path='/home' element={<Home />}></Route>
          <Route path='/' element={<Home />}></Route>
          <Route path='/food' element={<Food />}></Route>
          <Route path='/recipe' element={<Recipe />}></Route>
          <Route path='/movie' element={<Movie />}></Route>
          <Route path='/product' element={<Product />}></Route>
        </Routes>
        </BrowserRouter>
    </>
  )
}

export default App