import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import useCart from "../hooks/useCart.jsx";
import "../styles/Checkout.css";

const Checkout = () => {
  const { cart, dispatch } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
  });

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  const handlePlaceOrder = useCallback(() => {
    if (!formData.name || !formData.address || !formData.phone) {
      alert("Please fill in all fields");
      return;
    }

    const order = {
      id: Date.now(),
      date: new Date().toISOString(),
      items: cart,
      total: totalPrice,
      customer: formData,
    };

    const existingOrders = JSON.parse(localStorage.getItem("orders") || "[]");
    const updatedOrders = [...existingOrders, order];
    localStorage.setItem("orders", JSON.stringify(updatedOrders));

    dispatch({ type: "CLEAR" });

    navigate("/orders");
  }, [formData, cart, totalPrice, dispatch, navigate]);

  if (cart.length === 0) {
    return (
      <div className="checkout-container">
        <h1>Checkout</h1>
        <p>Your cart is empty. Add some items to proceed.</p>
        <button className="back-to-menu-btn" onClick={() => navigate("/menu")}>
          Back to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <h1>Checkout</h1>

      <div className="checkout-content">
        <div className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-items">
            {cart.map((item) => (
              <div key={item.id} className="summary-item">
                <img
                  src={item.image}
                  alt={item.name}
                  className="summary-item-image"
                />
                <div className="summary-item-details">
                  <h3>{item.name}</h3>
                  <p>
                    ₹{item.price} × {item.quantity}
                  </p>
                  <p className="item-total">₹{item.price * item.quantity}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="summary-total">
            <h3>Total: ₹{totalPrice}</h3>
          </div>
        </div>

        <div className="checkout-form">
          <h2>Delivery Details</h2>
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Delivery Address</label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                rows="3"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </div>

            <button
              type="button"
              className="place-order-btn"
              onClick={handlePlaceOrder}
            >
              Place Order - ₹{totalPrice}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
