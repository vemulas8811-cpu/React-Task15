import { useState } from "react";
import { NavLink } from "react-router-dom";
import useCart from "../hooks/useCart.jsx";
import useAuth from "../hooks/useAuth.jsx";
import { useDarkMode } from "../context/DarkModeContext.jsx";
import "../styles/Navbar.css";

const Navbar = () => {
  const { cart } = useCart();
  const { user } = useAuth();
  const { darkMode, toggleDarkMode } = useDarkMode();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="navbar">
      <h2 className="logo">🍔 FoodApp</h2>

      <div className="hamburger" onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className={`nav-links ${isMenuOpen ? "open" : ""}`}>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
          onClick={() => setIsMenuOpen(false)}
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
          onClick={() => setIsMenuOpen(false)}
        >
          About
        </NavLink>
        <NavLink
          to="/menu"
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
          onClick={() => setIsMenuOpen(false)}
        >
          Menu
        </NavLink>
        <NavLink
          to="/orders"
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
          onClick={() => setIsMenuOpen(false)}
        >
          Orders
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? "nav-item active" : "nav-item"
          }
          onClick={() => setIsMenuOpen(false)}
        >
          Contact
        </NavLink>

        <NavLink
          to="/cart"
          className={({ isActive }) =>
            `cart-link ${isActive ? "active" : ""}`.trim()
          }
          onClick={() => setIsMenuOpen(false)}
        >
          Cart ({totalItems})
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `profile-link ${isActive ? "active" : ""}`.trim()
          }
          onClick={() => setIsMenuOpen(false)}
        >
          <span className="profile-icon">👤</span>
          {user ? user.name : "Login"}
        </NavLink>

        <button
          className="dark-mode-toggle"
          onClick={toggleDarkMode}
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
