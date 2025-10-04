import Price from "./Price"
let newPrice = [12000, 9999, 1999 , 399]
    let oldPrice = [15000, 12000, 3000, 601]
    let name = ["Poco M6", "Apple Pencil", "HP400 Keyboard", "Zeboronics Mouse"]
    let description = ["6 gb Ram, 128 storage", "just nice and smooth", "Mechanical keyboard , RGB", "Hi-speed Gaming Mouse" ]
    
function Product({ ind }){
    let design = {
        border : "3px solid black",
        borderRadius : "5px",
        margin : "10px 25px",
        padding : "10px 25px"
    }
    return (
        <div style={design} >
            <h2>{name[ind]}</h2>
            <p>{description[ind]}</p>
            <Price oldPrice={oldPrice[ind]} newPrice={newPrice[ind]} />
        </div>
        
       
    )
}
export default Product;