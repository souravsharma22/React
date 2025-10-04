import Product from "./Product"

function ProductTab(){
    let styles = {
        display : "flex",
        flexWrap : 'wrap',
        justifyContent : "center",
        alignItems : "center",
        gap : "20px"
    }
    return (
        <div className="ProductList" style={styles}>
            <Product ind={0} />
            <Product ind={1} />
            <Product ind={2} />
            <Product ind={3} />
        </div>
    )
}
export default ProductTab;