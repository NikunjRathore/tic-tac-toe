import React from "react";

import Task from "./Todoitem";

import "./index.css";

interface Taskitem{
    id: number,
    title: string
}

interface TodoProps{
    items: Taskitem[]
}


const ListOfTask: React.FC<TodoProps> =(props)=>{
    return (
        <div>
            <h2>Tasks</h2>
            <ol>
                
                {props.items.map(item =>
                    <Task key={item.id} title={item.title}></Task>
                )}
                
            </ol>
        </div>
    )
}

export default ListOfTask;