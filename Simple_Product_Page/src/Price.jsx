export default function Price({ oldPrice, newPrice }) {
    let cutstyle = {
        textDecorationLine: "line-through"
    }
    let divstyle = {
        backgroundColor: "yellow",
        color : "black"
    }
    return (
        
            <div style={divstyle}> <span style={cutstyle}><i>{oldPrice}</i></span>  <b>{newPrice}</b></div>
        
    )
}