import { useState  } from "react";

export default function LudoBoard(){

    let [moves , setMoves] = useState({blue:0, red:0, yellow:0, green:0});

    let updateCount=() =>{
        setMoves((prevMoves)=>{
            return {...prevMoves,blue: prevMoves.blue + 1 }
        })
    }

    return (
        <div style={{margin:"50px",  justifyContent:"center", alignItems: "center"}} className="board">
            
            <div className="boardPiece">
                <p>Blue count  = {moves.blue}</p>
                <button onClick={updateCount} style={{backgroundColor:"blue"}}>+1</button>
            </div>
            <div className="boardPiece">
                <p>yellow count  = {moves.yellow}</p>
                <button style={{backgroundColor:"yellow", color:"black"}}>+1</button>
            </div>
            <div className="boardPiece">
                <p>red count  = {moves.red}</p>
                <button style={{backgroundColor:"red"}}>+1</button>
            </div>
            <div className="boardPiece">
                <p>green count  = {moves.green}</p>
                <button style={{backgroundColor:"green"}}>+1</button>
            </div>
        </div>
    )
}