import FoodCard from "../components/FoodCard.jsx";
import "../styles/Menu.css";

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

const foodItems = [
  { id: 1, name: "Margherita Pizza", price: 200, image: pizza },
  { id: 2, name: "Cheese Burger", price: 150, image: burger },
  { id: 3, name: "White Sauce Pasta", price: 180, image: pasta },
  { id: 4, name: "Veg Sandwich", price: 120, image: sandwich },
  { id: 5, name: "French Fries", price: 100, image: fries },
  { id: 6, name: "Chicken Pizza", price: 250, image: chickenPizza },
  { id: 7, name: "Double Burger", price: 220, image: doubleBurger },
  { id: 8, name: "Red Sauce Pasta", price: 190, image: redPasta },
  { id: 9, name: "Paneer Roll", price: 140, image: paneerRoll },
  { id: 10, name: "Cold Coffee", price: 90, image: coffee },
  { id: 11, name: "Veg Pizza", price: 210, image: vegPizza },
  { id: 12, name: "Chicken Burger", price: 180, image: chickenBurger },
  { id: 13, name: "Alfredo Pasta", price: 230, image: alfredo },
  { id: 14, name: "Garlic Bread", price: 110, image: garlicBread },
  { id: 15, name: "Chocolate Shake", price: 130, image: shake },
  { id: 16, name: "Farmhouse Pizza", price: 260, image: farmhouse },
  { id: 17, name: "Veg Burger", price: 140, image: vegBurger },
  { id: 18, name: "Mac & Cheese", price: 200, image: mac },
  { id: 19, name: "Spring Rolls", price: 160, image: springRoll },
  { id: 20, name: "Ice Cream", price: 80, image: iceCream },
  { id: 21, name: "Paneer Pizza", price: 240, image: paneerPizza },
  { id: 22, name: "Grilled Burger", price: 190, image: grilledBurger },
  { id: 23, name: "Spaghetti", price: 210, image: spaghetti },
  { id: 24, name: "Nachos", price: 150, image: nachos },
  { id: 25, name: "Lemon Juice", price: 70, image: lemon },
];

const Menu = () => {
  return (
    <div className="menu-container">
      <h1 className="menu-title">Our Menu</h1>

      <div className="menu-grid">
        {foodItems.map((item) => (
          <FoodCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default Menu;
