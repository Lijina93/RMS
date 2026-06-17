require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });

const connectDB = require("../config/database");
const FoodMenu = require("../models/FoodMenu");

const sampleFoods = [
  {
    food_name: "Margherita Pizza",
    category: "Main Course",
    price: 299,
    description: "Classic tomato and mozzarella pizza",
  },
  {
    food_name: "Chicken Biryani",
    category: "Main Course",
    price: 349,
    description: "Aromatic basmati rice with spiced chicken",
  },
  {
    food_name: "Caesar Salad",
    category: "Starters",
    price: 199,
    description: "Crisp romaine with parmesan and croutons",
  },
  {
    food_name: "Chocolate Brownie",
    category: "Desserts",
    price: 149,
    description: "Warm brownie with chocolate sauce",
  },
];

async function seed() {
  await connectDB();
  const count = await FoodMenu.countDocuments();
  if (count > 0) {
    console.log("Food menu already has data. Skipping seed.");
    process.exit(0);
  }
  await FoodMenu.insertMany(sampleFoods);
  console.log("Sample food menu items added.");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
