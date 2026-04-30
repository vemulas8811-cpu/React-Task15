export const APP_NAME = "FoodApp";

export const DELIVERY_CHARGE = 40;

export const CURRENCY = "₹";

export const FOOD_CATEGORIES = [
  { id: 0, name: "All", icon: "🍽️" },
  { id: 1, name: "Pizza", icon: "🍕" },
  { id: 2, name: "Burger", icon: "🍔" },
  { id: 3, name: "Pasta", icon: "🍝" },
  { id: 4, name: "Drinks", icon: "🥤" },
  { id: 5, name: "Snacks", icon: "🥐" },
];

export const getItemCategory = (name) => {
  const lowerName = name.toLowerCase();
  if (lowerName.includes("pizza")) return 1;
  if (lowerName.includes("burger")) return 2;
  if (
    lowerName.includes("pasta") ||
    lowerName.includes("spaghetti") ||
    lowerName.includes("alfredo") ||
    lowerName.includes("mac")
  )
    return 3;
  if (
    lowerName.includes("coffee") ||
    lowerName.includes("shake") ||
    lowerName.includes("juice")
  )
    return 4;
  return 5;
};
