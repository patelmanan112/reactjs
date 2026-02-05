import React from "react";
import {useState} from "react"
import './Count.css'
function Count(){
    var[count1 , SetCount] = useState(0);
    var[check , setCheck] = useState(false);
    function increase(){
        SetCount(++count1)
        setCheck(false)
    }
    function decrease(){
        if(count1>0){
             SetCount( --count1)
        }
        else{
             setCheck(true);
        }
    }
    function reset(){
        SetCount(count1=0)
    }
    return(
        <>
        <h1>Count</h1>
        <div className="holdCount">
        <h1>{count1}</h1> <br />
        <div className="allCountBtn">
          <button onClick={increase}>Increase</button>
        <button onClick={decrease} disabled ={check}>decrease</button>
        <button onClick={reset}>reset</button>
      </div>
        </div>
        </>
    )
}
export default Count