import { createContext, useReducer, useEffect } from "react";
import { cartReducer } from "../reducer/cartReducer.jsx";

export const CartContext = createContext();

const initializeCart = () => {
  const savedCart = localStorage.getItem("cart");
  return savedCart ? JSON.parse(savedCart) : [];
};

const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, [], initializeCart);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
