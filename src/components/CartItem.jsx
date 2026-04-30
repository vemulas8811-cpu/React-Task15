
import "../styles/CartItem.css";

const CartItem = ({ item, onRemove }) => {
  return (
    <div className="cart-item-box">
      <h3>{item.name}</h3>

      <p>Price: ₹{item.price}</p>
      <p>Quantity: {item.quantity}</p>

      <button onClick={() => onRemove(item.id)}>
        Remove
      </button>
    </div>
  );
};

export default CartItem;