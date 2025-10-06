import { useState } from "react"

export default function LikeBtn(){
    let [liked, setLiked] = useState(false);
    let [clicks, setClicks] = useState(0);

    let likeit = ()=>{
        setLiked(!liked);
        setClicks(clicks+1);
    }

    return (
        <div>
            <p>Clicks = {clicks}</p>
            <p onClick={likeit}>{liked==false? <i className="fa-regular fa-heart"></i> : <i className="fa-solid fa-heart"></i>}</p>
            
        </div>
    )
}