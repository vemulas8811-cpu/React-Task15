import { useState } from "react";
import FoodCard from "../components/FoodCard.jsx";
import "../styles/Home.css";

import margheritaPizza from "../assets/images/margherita-pizza.png";
import cheeseBurger from "../assets/images/cheese-burger.png";
import whiteSaucePasta from "../assets/images/white-sauce-pasta.png";
import farmhousePizza from "../assets/images/farmhouse-pizza.png";
import chickenBurger from "../assets/images/chicken-burger.png";
import alfredoPasta from "../assets/images/alfredo-pasta.png";
import paneerPizza from "../assets/images/paneer-pizza.png";
import grilledBurger from "../assets/images/grilled-burger.png";
import spaghetti from "../assets/images/spaghetti.png";

const Home = () => {
  const [message] = useState("Welcome to FoodApp 🍕");

  const popularItems = [
    { id: 1, name: "Margherita Pizza", price: 200, image: margheritaPizza },
    { id: 2, name: "Cheese Burger", price: 150, image: cheeseBurger },
    { id: 3, name: "White Sauce Pasta", price: 180, image: whiteSaucePasta },
  ];

  const mostSold = [
    { id: 4, name: "Farmhouse Pizza", price: 260, image: farmhousePizza },
    { id: 5, name: "Chicken Burger", price: 180, image: chickenBurger },
    { id: 6, name: "Alfredo Pasta", price: 230, image: alfredoPasta },
  ];

  const featured = [
    { id: 7, name: "Paneer Pizza", price: 240, image: paneerPizza },
    { id: 8, name: "Grilled Burger", price: 190, image: grilledBurger },
    { id: 9, name: "Spaghetti", price: 210, image: spaghetti },
  ];

  return (
    <div className="home-container">
      <h1>{message}</h1>

      <section>
        <h2>⭐ Popular Items</h2>
        <div className="home-grid">
          {popularItems.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section>
        <h2>🔥 Most Sold</h2>
        <div className="home-grid">
          {mostSold.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section>
        <h2>🌟 Featured</h2>
        <div className="home-grid">
          {featured.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
