import { useState } from "react";
import Ticket from "./Ticket";
import { genRandomNumbers, sum } from "./helper";
import Button from "./Button";

export default function Lottery({n=3 , winCondition}){
    let [ticket, setTicket] = useState(()=> genRandomNumbers(n));
    let isWinning  = winCondition(ticket);

    function newTicket(){
        setTicket(genRandomNumbers(n));
    }

    return (
        <>
            <Ticket ticket={ticket} />
            <Button action={newTicket} func1={"Buy New Ticket"} />
            <h1>{isWinning? "Congratulations, You won":""}</h1>
        </>
    )
}