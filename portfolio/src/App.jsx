import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div className="main">
   
      <div className="logo">
        <div className="portfolio">
          <h1>Portfolio</h1>
        </div>
        <div className="contactNav">
          <h3>Contact</h3>
        </div>
      </div>
   

     </div>
    </>
  )
}

export default App
