import React,{useState} from "react";
import "./index.css";

interface BlockProp{
    value: string
    onClick?: () => void
}

const Block:React.FC<BlockProp> = (props)=>{
    return (
        <div className="block" onClick={props.onClick}>{props.value}</div>
    )
}

const checkWinner = ( board: string[])=>{
    const winLogic = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8]
    ];
    for(let i=0;i<winLogic.length;i++){
        const [a,b,c] = winLogic[i];
        if(board[a] && board[a]===board[b] && board[b]===board[c] ) return true;
        
    }
    return false;
}

const Board: React.FC= ()=>{

    const [state,setState]= useState(Array(9).fill(null));
    const [curTurn,setCurTurn]= useState<string>("X");
    const handleClick = (index:number)=>{ 
        const newState = [...state];
        if(newState[index] !== null)return;
        newState[index]= curTurn;
        setState(newState);
        if(checkWinner(newState)){
            alert(`${curTurn} won the game`);
            return;
        }
        setCurTurn(curTurn==='X'?'O':"X");
    };
    return (
        <div className="board">
            <div className="row">
                <Block onClick={()=> handleClick(0)} value={state[0]} />
                <Block onClick={()=> handleClick(1)} value={state[1]}/>
                <Block onClick={()=> handleClick(2)} value={state[2]}/>
                
            </div>
            <div className="row">
                <Block onClick={()=> handleClick(3)} value={state[3]}/>
                <Block onClick={()=> handleClick(4)} value={state[4]}/>
                <Block onClick={()=> handleClick(5)} value={state[5]}/>
            </div>
            <div className="row">
                <Block onClick={()=> handleClick(6)} value={state[6]}/>
                <Block onClick={()=> handleClick(7)} value={state[7]}/>
                <Block onClick={()=> handleClick(8)} value={state[8]}/>
            </div>
        </div>
    )
}

export default Board;