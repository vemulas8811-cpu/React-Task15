import useCart from "../hooks/useCart";
import "../styles/Cart.css";

const Cart = () => {
  const { cart, dispatch } = useCart();

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <div className="cart-container">
      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <h3>{item.name}</h3>

              <p>Price: ₹{item.price}</p>
              <p>Quantity: {item.quantity}</p>

              <button
                className="remove-btn"
                onClick={() => dispatch({ type: "REMOVE", payload: item.id })}
              >
                Remove
              </button>
            </div>
          ))}

          <h2 className="total">Total: ₹{totalPrice}</h2>

          <button
            className="clear-btn"
            onClick={() => dispatch({ type: "CLEAR" })}
          >
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
