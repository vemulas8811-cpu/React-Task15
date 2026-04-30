import useCart from "../hooks/useCart";
import useAuth from "../hooks/useAuth";
import { useNavigate, Navigate } from "react-router-dom";
import "../styles/Cart.css";

const Cart = () => {
  const { cart, dispatch } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return <Navigate to="/profile" />;
  }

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
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image"
                />

                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p>Price: ₹{item.price}</p>
                  <p>Quantity: {item.quantity}</p>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      dispatch({ type: "REMOVE", payload: item.id })
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <h2 className="total">Total: ₹{totalPrice}</h2>

          <div className="cart-actions">
            <button
              className="checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>

            <button
              className="clear-btn"
              onClick={() => dispatch({ type: "CLEAR" })}
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
