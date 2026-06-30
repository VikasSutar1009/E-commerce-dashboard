import "../styles/Cart.css";

function Cart({
    cart,
    setShowCart,
    removeFromCart,
}) {
    const total = cart.reduce(
        (sum, item) =>
            sum + item.price * item.quantity,
        0
    );

    return (
        <div className="cart-overlay">
            <div className="cart-container">
                <div className="cart-header">
                    <h2>Shopping Cart</h2>

                    <button
                        className="close-btn"
                        onClick={() =>
                            setShowCart(false)
                        }
                    >
                        ✖
                    </button>
                </div>

                {cart.length === 0 ? (
                    <p>No items in cart</p>
                ) : (
                    <>
                        {cart.map((item) => (
                            <div
                                key={item.id}
                                className="cart-item"
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                />

                                <div>
                                    <h4>{item.title}</h4>

                                    <p>
                                        Quantity:
                                        {item.quantity}
                                    </p>

                                    <p>
                                        $
                                        {(
                                            item.price *
                                            item.quantity
                                        ).toFixed(2)}
                                    </p>
                                    <button
                                        className="remove-cart-btn"
                                        onClick={() =>
                                            removeFromCart(item.id)
                                        }>
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}

                        <h3>
                            Total: $
                            {total.toFixed(2)}
                        </h3>
                    </>
                )}
            </div>
        </div>
    );
}

export default Cart;