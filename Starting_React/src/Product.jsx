function Product({title, description}){
    let color = { backgroundColor: "green"}
    return(
        <div style={color}>
            <h2>{title}</h2>
            <h4>{description}</h4>
        </div>
    )
}
export default Product;