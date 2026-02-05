import React from "react";
import {Link} from "react-router-dom"
import "./Home.css"
function Home(){
    return(
        <>
        <div className="containallAssignment">
        <div className="AssignmentList">
            <h2> Assignmnet2</h2>
        <Link to = "/assignment2">Click  Me</Link>
        </div>
        <div className="AssignmentList">
            <h2>Assignment3</h2>
            <Link to = "/assignment3">Click  Me</Link>
        </div>
        <div className="AssignmentList">
            <h2>Assignment4</h2>
            <Link to = "/assignment4">Click  Me</Link>
        </div>
        <div className="AssignmentList">
        <h2>Assignment5</h2>
            <Link to = "/assignment5">Click  Me</Link>
        </div>
        <div className="AssignmentList">
        <h2>Assignment6</h2>
            <Link to = "/assignment6">Click  Me</Link>
        </div>
        </div>
        </>
    )
}
export default Home