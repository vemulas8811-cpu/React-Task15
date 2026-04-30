import { useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useCart from "../hooks/useCart.jsx";
import useAuth from "../hooks/useAuth.jsx";
import { FOOD_ITEMS } from "../utils/foodItems.js";
import "../styles/ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { dispatch } = useCart();
  const { user } = useAuth();
  const [quantity, setQuantity] = useState(1);

  const item = FOOD_ITEMS.find((item) => item.id === parseInt(id));

  if (!item) {
    return <div className="product-not-found">Product not found</div>;
  }

  const handleQuantityChange = useCallback((change) => {
    setQuantity((prev) => Math.max(1, prev + change));
  }, []);

  const handleAddToCart = useCallback(() => {
    if (!user) {
      alert("Please login to add items to cart");
      navigate("/profile");
      return;
    }
    for (let i = 0; i < quantity; i++) {
      dispatch({
        type: "ADD_TO_CART",
        payload: item,
      });
    }
    navigate("/cart");
  }, [dispatch, item, quantity, navigate, user]);

  return (
    <div className="product-details-container">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back to Menu
      </button>

      <div className="product-details">
        <div className="product-image-section">
          <img src={item.image} alt={item.name} className="product-image" />
        </div>

        <div className="product-info-section">
          <h1 className="product-title">{item.name}</h1>
          <p className="product-price">₹{item.price}</p>
          <p className="product-description">{item.description}</p>

          <div className="quantity-section">
            <label>Quantity:</label>
            <div className="quantity-controls">
              <button
                className="quantity-btn"
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1}
              >
                -
              </button>
              <span className="quantity-value">{quantity}</span>
              <button
                className="quantity-btn"
                onClick={() => handleQuantityChange(1)}
              >
                +
              </button>
            </div>
          </div>

          <button className="add-to-cart-btn" onClick={handleAddToCart}>
            Add {quantity} to Cart - ₹{item.price * quantity}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
