import { useState } from 'react'
import {BrowserRouter ,Routes , Route} from 'react-router-dom'
import './App.css'
import StudentCard from './component/Assignment2/StudentCard.jsx'
import StudentList from './component/Assignment2/StudentList.jsx'
import Count from './component/Assignment3/Count.jsx'
import API from './component/Assignment4/API.jsx'
import Post from './component/Assignment5/Post.jsx'
import Product from './component/Assignment6/Product.jsx'
import Home from './component/Home/Home.jsx'

function App() {


  return (
    <>
  <BrowserRouter>
  <Routes>
    <Route path='/' element= {<Home/>}></Route>
    <Route path='/home/assignment2' element= {[<Home/> ,<StudentList/> ]}></Route>
    <Route path='/assignment2' element = {<StudentList/>}></Route>
    <Route path='/assignment3' element = {<Count/>}></Route>
    <Route path='/assignment4' element = {<API/>}></Route>
    <Route path='/assignment5' element = {<Post/>}></Route>
    <Route path='/assignment6' element = {<Product/>}></Route>
  </Routes>
  </BrowserRouter>
  {/* <Home/> */}
   {/* <StudentList/> */}
   {/* <Count/> */}
   {/* <API/> */}
   {/* <Post/> */}
   {/* <Product/> */}
    </>
  )
}

export default App
