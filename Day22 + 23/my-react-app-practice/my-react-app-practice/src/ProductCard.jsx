import PropTypes from "prop-types"


function ProductCard({ name = "", price = 0.0, inStock = 0 }) {
    return (
        <div className="productInfo">
            <p>Name: {name}</p>
            <p>Price: {price}</p>
            <p>Instock: {inStock > 0 ? <span style={{ color: "green" }}>Con hang</span> : <span style={{ color: "red" }}>Het hang</span>} </p>
        </div>
    );
}

ProductCard.propTypes = {
    name: PropTypes.string,
    price: PropTypes.number,
    inStock: PropTypes.number
}

export default ProductCard;