import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Child from './components/child'
import './App.css'

// const arr =["Apple" , "Banana" , "Mango" , "Guava"]
// const obj = {"apple":1 , "banana":2, "pineapple":1};
function App() {
  // const [bool , setBool] = useState(false)
  // const[aabe , setAabe] = useState(obj);

  // function remove(index){
  //   console.log(aabe.keys);
    
  //   setAabe(Object.keys(aabe).filter((data , ind)=>  ind !== index))
  // }
  // remove(index)
  // const [count, setCount] = useState(arr)
  // const[value , setValue] = useState(0)
  // const[fun , setFun] =useState("")
  // console.log(count);

  // function remove(indx){
  //   setCount(count.filter((data, index)=>index != indx))
  //   }
  //   function addtodo(str){
  //     console.log(str)
  //     setCount([...count , str])

  //   }


  function color(){
    let r = Math.floor(Math.random()*256);
    let g = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);
    console.log(`rgb(${r} , ${g} , ${b})`);
    
    return `rgb(${r} , ${g} , ${b})`

    console.log(r)
  }
  function addColor(){
    
      firstPara.style.color = color()
      
    
  }
  // color()
  return (
    <>
    {/* <input type="text" onChange={(e)=>{setFun(e.target.value)}}  />
    <button onClick={()=>{addtodo(fun)}}>Add </button>
  {count.map((element , index)=>(
    <div>
      <ul>
        <li key = {index}>{element}</li>
        <button onClick={()=>{remove(index)}} >Click me</button>
       
      </ul>
    </div>
  ))}
  {
    
  } */}
  

{/* { bool?
    <div>
    <p>Error Occur</p>
    <button onClick={()=>setBool(!bool)}>Click me</button>
    </div>
  :
  <div>
    <p>Data loading...</p>
    <button onClick={()=>setBool(!bool)}>Click me</button>
  </div>
} */}

  <p className='firstPara'>Hello this is new para</p>
  <p className='secondPara'>Hello this is new para to change the color and background color</p>
  <Child fun= {color}/>
    </>
  )
}

export default App
// usecustom hook useeffect used in js file