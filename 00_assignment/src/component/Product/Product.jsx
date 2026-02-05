import React from 'react'
import { useEffect , useState} from 'react'
import './Product.css'
export default function Product() {
  const[data , useData] = useState([]);
  useEffect(()=>{
fetch("https://fakestoreapi.com/products")
.then((res)=>res.json())
.then((value)=>{
 
  console.log(value);
  useData(value)
})
  },[])
  return (
    <div className='mainProduct'>
      {data.map((element)=>(
       <div className="containerProduct" key={element.id} >
         <img src={element.image} alt="" className='imageProduct' />
         <h3>{element.title}</h3>
         <div className="manage">
          <h3>{element.price}</h3>
        <h4>{element.rating.rate} ⭐</h4>
         </div>
      
       </div>
      ))}
      
    </div>
  )
}
