import React from 'react'
import { useState } from 'react'
export default function PostHandle(props) {
      var[like , SetLike] = useState(30);
      var[bull , useBollen] = useState(false)
    function increaseLike(){
        SetLike(++like);
        useBollen(true);

        
        
    }
    
  return (
    <div>
        <h1>Hello</h1>
      <img src={props.image} alt="" />
      <button onClick={increaseLike} disabled = {bull} >💖</button>
      <h4> Like: {like}</h4>
    </div>
  )
}
