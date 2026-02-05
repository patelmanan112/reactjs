import React from 'react'
import App from '../App'
export default function Child(props) {
  return (
    <div>
      <button onClick={()=>props.fun()}>Change color</button>
    </div>
  )
}
