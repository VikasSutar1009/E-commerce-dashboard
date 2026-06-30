import "../styles/Product.css";
function ProductList({
    products,
    removeProduct,
    addToCart
}) {
    return (
        <div className="product-grid">
            {products.map((item) => (
                <div
                    key={item.id}
                    className="product-card"
                >
                    <img
                        src={item.image}
                        alt={item.title}
                    />

                    <h4>{item.title}</h4>

                    <p>${item.price}</p>

                    <div className="btn-group">

                        <button
                            className="cart-btn"
                            onClick={() => addToCart(item)}
                        >
                            Add To Cart
                        </button>

                        <button
                            className="delete-btn"
                            onClick={() =>
                                removeProduct(item.id)
                            }
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default ProductList;