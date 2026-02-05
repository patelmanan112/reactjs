import React from 'react'
import { useState } from 'react'
import CardStudent from './StudentCard.jsx'
import './StudentList.css'
let arr = [{ name: "Manan", age: 17, course: "CSE", city: "Kothamba" }, { name: "Mann", age: 17, course: "CSE", city: "Kalol" }, { name: "Het", age: 17, course: "CSE", city: "Kalol" }, { name: "Ritesh", age: 17, course: "CSE", city: "Kalol" }, { name: "Kuldeep", age: 17, course: "CSE", city: "Kalol" }, { name: "Vijay", age: 17, course: "CSE", city: "Kalol" }, { name: "Pal", age: 17, course: "CSE", city: "Kalol" }]
export default function StudentList() {
    const [count, setCount] = useState(arr);

    console.log(count[0].name);
    return (
        <div className='allContentStudent'>
            {count.map((element) => (
                <CardStudent name={element.name} age={element.age} city={element.city} course={element.course} />
            ))}
        </div>
    )
}
