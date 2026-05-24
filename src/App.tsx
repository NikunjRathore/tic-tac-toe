import React,{ useState} from "react";
import Board from "./components/board/index";
import ListOfTask from "./components/Todo";
import Counter from "./components/counter";




export const App: React.FC = ()=>{
    return <Board/>;
}

// const tasks=[
//     {
//         id: 1,
//         title: "Do your hw"
//     },
//     {
//         id: 2,
//         title: "Thank to Shiv"
//     }
// ]
// export const TaskShow:React.FC = ()=>{
//     const [state, setState]= useState<boolean>(false);

//     return (
//         <div>
//             <h5>this is from app</h5>

//             <ul>
//             <ListOfTask items= {tasks} ></ListOfTask>
//             <button onClick={()=>setState(!state)}>Toggle</button>
//             {state?<Counter/>:""}

//             </ul>
//         </div>
//     )
// }
