import  { useCallback } from "react";
import useCart from "../hooks/useCart";
import "../styles/FoodCard.css";

const FoodCard = ({ item }) => {
  const { dispatch } = useCart();

  const handleAddToCart = useCallback(() => {
    dispatch({
      type: "ADD",
      payload: item,
    });
  }, [dispatch, item]);

  return (
    <div className="food-card">
      <img
        src={item.image}
        alt={item.name}
        className="food-image"
      />

      <h3 className="food-title">{item.name}</h3>

      <p className="food-price">₹{item.price}</p>

      <button className="food-btn" onClick={handleAddToCart}>
        Add to Cart
      </button>
    </div>
  );
};

export default FoodCard;