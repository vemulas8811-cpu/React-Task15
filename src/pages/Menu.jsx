import { useState, useCallback, useMemo } from "react";
import FoodCard from "../components/FoodCard.jsx";
import Loader from "../components/Loader.jsx";
import "../styles/Menu.css";
import { FOOD_CATEGORIES, getItemCategory } from "../utils/constants.js";
import { FOOD_ITEMS } from "../utils/foodItems.js";

import pizza from "../assets/images/margherita-pizza.png";
import burger from "../assets/images/cheese-burger.png";
import pasta from "../assets/images/white-sauce-pasta.png";
import sandwich from "../assets/images/veg-sandwich.png";
import fries from "../assets/images/french-fries.png";
import chickenPizza from "../assets/images/chicken-pizza.png";
import doubleBurger from "../assets/images/double-burger.png";
import redPasta from "../assets/images/red-sauce-pasta.png";
import paneerRoll from "../assets/images/paneer-roll.png";
import coffee from "../assets/images/cold-coffee.png";
import vegPizza from "../assets/images/veg-pizza.png";
import chickenBurger from "../assets/images/chicken-burger.png";
import alfredo from "../assets/images/alfredo-pasta.png";
import garlicBread from "../assets/images/garlic-bread.png";
import shake from "../assets/images/chocolate-shake.png";
import farmhouse from "../assets/images/farmhouse-pizza.png";
import vegBurger from "../assets/images/veg-burger.png";
import mac from "../assets/images/mac.png";
import springRoll from "../assets/images/spring-rolls.png";
import iceCream from "../assets/images/ice-cream.png";
import paneerPizza from "../assets/images/paneer-pizza.png";
import grilledBurger from "../assets/images/grilled-burger.png";
import spaghetti from "../assets/images/spaghetti.png";
import nachos from "../assets/images/nachos.png";
import lemon from "../assets/images/lemon-juice.png";

const foodItems = FOOD_ITEMS;

const Menu = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, []);

  const handleCategoryChange = useCallback((categoryId) => {
    setIsLoading(true);
    setSelectedCategory(categoryId);
    setTimeout(() => setIsLoading(false), 300);
  }, []);

  const filteredItems = useMemo(() => {
    return foodItems.filter((item) => {
      const matchesSearch = item.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const itemCategory = getItemCategory(item.name);
      const matchesCategory =
        selectedCategory === 0 || itemCategory === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="menu-container">
      <h1 className="menu-title">🍽️ Our Menu</h1>

      <div className="menu-search-bar">
        <input
          type="text"
          placeholder="🔍 Search food items..."
          value={searchTerm}
          onChange={handleSearch}
          className="search-input"
        />
      </div>

      <div className="category-filters">
        {FOOD_CATEGORIES.map((category) => (
          <button
            key={category.id}
            className={`category-btn ${
              selectedCategory === category.id ? "active" : ""
            }`}
            onClick={() => handleCategoryChange(category.id)}
          >
            {category.icon} {category.name}
          </button>
        ))}
      </div>

      {isLoading ? (
        <Loader />
      ) : filteredItems.length > 0 ? (
        <div className="menu-grid">
          {filteredItems.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="no-items-message">
          <p>😔 No items found. Try a different search or category!</p>
        </div>
      )}
    </div>
  );
};

export default Menu;
