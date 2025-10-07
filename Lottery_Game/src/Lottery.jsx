import './Lottery.css'
import { genTicket, sum } from './helper';


import { useState } from "react"
export default function Lottery(){
    let [ticket, setTicket] = useState(()=>genTicket(3));
    let isWinning = sum(ticket) === 15;
    function newTicket(){
        setTicket(genTicket(3));
    }
    return (
        <>
        <div className="ticket">
            <h1>Lottery Ticket</h1>
            <hr />
            <div className="number">
                <span>{ticket[0]}</span>
                <span>{ticket[1]}</span>
                <span>{ticket[2]}</span>

            </div>
        </div>
        <button onClick={newTicket}>Buy new Ticket</button>
        <h1>{isWinning? "Congratulations, You Won":""}</h1>
        </>
    )
}