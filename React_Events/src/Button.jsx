function buynow(){
    alert("Item added to kart")
}
function doubclick(){
    alert("Interest has been captured");
}

function Button(){
    return (
        <div>
            <button onClick={buynow} >Buy Now</button>
            <button onDoubleClick={doubclick} >doubler Click</button>
        </div>
    )
}

export default Button;