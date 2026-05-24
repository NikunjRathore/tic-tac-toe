import React from "react";
import "./index.css";

interface Todoprops{
    title: string
}

const Task:React.FC<Todoprops> = (props)=>{
    return (
        <div>
            <h6>{props.title}</h6> 
            <button>Completed</button>
            
        </div>
    )
}

export default Task;