import React from 'react'
import StudentList from './StudentList.JSX'
import './StudentCard.css'
export default function StudentCard(props) {
  console.log({ props })
  return (
    <div className='studentName'>

      <p>Name: {props.name}</p>
      <p>Cource: {props.course}</p>
      <p>Age: {props.age}</p>
      <p>City: {props.city}</p>

    </div>
  )
}
