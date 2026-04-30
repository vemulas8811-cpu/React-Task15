import { createContext, useReducer, useEffect, useContext } from "react";
import { cartReducer } from "../reducer/cartReducer.jsx";
import { AuthContext } from "./AuthContext.jsx";

export const CartContext = createContext();

const CartProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const storageKey = user ? `cart_${user.name}` : null;

  const initializeCart = () => {
    if (!storageKey) return [];
    const savedCart = localStorage.getItem(storageKey);
    return savedCart ? JSON.parse(savedCart) : [];
  };

  const [cart, dispatch] = useReducer(cartReducer, [], initializeCart);

  useEffect(() => {
    if (user && storageKey) {
      localStorage.setItem(storageKey, JSON.stringify(cart));
    }
  }, [cart, user, storageKey]);

  useEffect(() => {
    if (!user) {
      dispatch({ type: "CLEAR" });
      return;
    }
    const savedCart = localStorage.getItem(storageKey);
    dispatch({ type: "SET", payload: savedCart ? JSON.parse(savedCart) : [] });
  }, [storageKey, user]);

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
