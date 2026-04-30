import { Link } from "react-router-dom";
import useCart from "../hooks/useCart.jsx";
import useAuth from "../hooks/useAuth.jsx";
import "../styles/Navbar.css";

const Navbar = () => {
  const { cart } = useCart();
  const { user } = useAuth();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <h2 className="logo">🍔 FoodApp</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/contact">Contact</Link>

        <Link to="/cart" className="cart-link">
          Cart ({totalItems})
        </Link>

        <Link to="/profile" className="profile-link">
          {user ? user.name : "Login"}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
