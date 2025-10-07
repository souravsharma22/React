import TicketNum from "./LotteryNum";
import './Ticket.css'

export default function Ticket({ticket})
{
    return (
        <div className="ticket">
            <h2>Lottery Ticket</h2>
            {
                ticket.map((num, i)=>(
                    <TicketNum num={num} key={i} />
                ))
            }
        </div>
    )
}