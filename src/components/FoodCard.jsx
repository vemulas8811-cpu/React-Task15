import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import useCart from "../hooks/useCart.jsx";
import useAuth from "../hooks/useAuth.jsx";
import "../styles/FoodCard.css";

const FoodCard = ({ item }) => {
  const { dispatch } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleAddToCart = useCallback(() => {
    if (!user) {
      alert("Please login to add items to cart");
      navigate("/profile");
      return;
    }
    dispatch({
      type: "ADD_TO_CART",
      payload: item,
    });
  }, [dispatch, item, user, navigate]);

  const handleCardClick = useCallback(() => {
    navigate(`/product/${item.id}`);
  }, [navigate, item.id]);

  return (
    <div className="food-card" onClick={handleCardClick}>
      <div className="food-image-wrap">
        <img src={item.image} alt={item.name} className="food-image" />
      </div>

      <h3 className="food-title">{item.name}</h3>

      <p className="food-price">₹{item.price}</p>

      <button
        className="food-btn"
        onClick={(e) => {
          e.stopPropagation();
          handleAddToCart();
        }}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default FoodCard;
