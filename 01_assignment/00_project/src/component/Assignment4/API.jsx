import { useEffect , useState } from "react";
import './API.css'

function API(){
    var[arr , SetArrayAPI] = useState([])
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((res)=>res.json())
        .then((data)=>{
          SetArrayAPI(data)
           
           
            
        })
    },[])
     console.log(arr);
    return(
        <>
        <div className="allAPICard">
          
            {arr.map((element)=>(
                <div className="allAPI">
               <h2>Name: {element.name}</h2>
               <h5>Email: {element.email}</h5>
               <p>City: {element.address.city}</p>
               </div>
            ))}
        </div>
        </>
    )
}
export default API