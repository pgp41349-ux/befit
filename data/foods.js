// Approximate calorie values for common Indian foods per typical serving.
// Values are averages compiled from standard nutrition references and will
// vary with recipe/portion - treat as an estimate, not a lab measurement.

export const FOOD_CATEGORIES = [
  "Breakfast",
  "Rice & Breads",
  "Dals & Curries",
  "Snacks",
  "Sweets",
  "Beverages",
  "Fruits",
  "Dairy, Eggs & Protein",
];

export const FOODS = [
  // Breakfast
  { id: "bf-1", name: "Idli", category: "Breakfast", unit: "1 piece", calories: 39 },
  { id: "bf-2", name: "Plain Dosa", category: "Breakfast", unit: "1 piece", calories: 133 },
  { id: "bf-3", name: "Masala Dosa", category: "Breakfast", unit: "1 piece", calories: 250 },
  { id: "bf-4", name: "Poha", category: "Breakfast", unit: "1 bowl (150g)", calories: 250 },
  { id: "bf-5", name: "Upma", category: "Breakfast", unit: "1 bowl (150g)", calories: 200 },
  { id: "bf-6", name: "Aloo Paratha", category: "Breakfast", unit: "1 piece", calories: 300 },
  { id: "bf-7", name: "Plain Paratha", category: "Breakfast", unit: "1 piece", calories: 260 },
  { id: "bf-8", name: "Puri", category: "Breakfast", unit: "1 piece", calories: 100 },
  { id: "bf-9", name: "Medu Vada", category: "Breakfast", unit: "1 piece", calories: 130 },
  { id: "bf-10", name: "Sambar", category: "Breakfast", unit: "1 bowl", calories: 120 },
  { id: "bf-11", name: "Coconut Chutney", category: "Breakfast", unit: "2 tbsp", calories: 60 },
  { id: "bf-12", name: "Bread Omelette (2 eggs)", category: "Breakfast", unit: "1 serving", calories: 250 },
  { id: "bf-13", name: "Cornflakes with Milk", category: "Breakfast", unit: "1 bowl", calories: 180 },
  { id: "bf-14", name: "Uttapam", category: "Breakfast", unit: "1 piece", calories: 160 },

  // Rice & Breads
  { id: "rb-1", name: "Roti / Chapati (whole wheat)", category: "Rice & Breads", unit: "1 piece", calories: 71 },
  { id: "rb-2", name: "Naan", category: "Rice & Breads", unit: "1 piece", calories: 260 },
  { id: "rb-3", name: "Steamed Rice", category: "Rice & Breads", unit: "1 cup (150g)", calories: 200 },
  { id: "rb-4", name: "Jeera Rice", category: "Rice & Breads", unit: "1 cup", calories: 250 },
  { id: "rb-5", name: "Chicken Biryani", category: "Rice & Breads", unit: "1 plate (250g)", calories: 450 },
  { id: "rb-6", name: "Veg Biryani", category: "Rice & Breads", unit: "1 plate (250g)", calories: 350 },
  { id: "rb-7", name: "Curd Rice", category: "Rice & Breads", unit: "1 bowl", calories: 200 },
  { id: "rb-8", name: "Lemon Rice", category: "Rice & Breads", unit: "1 bowl", calories: 230 },

  // Dals & Curries
  { id: "dc-1", name: "Toor / Arhar Dal", category: "Dals & Curries", unit: "1 bowl", calories: 150 },
  { id: "dc-2", name: "Dal Makhani", category: "Dals & Curries", unit: "1 bowl", calories: 280 },
  { id: "dc-3", name: "Rajma Curry", category: "Dals & Curries", unit: "1 bowl", calories: 220 },
  { id: "dc-4", name: "Chole (Chickpea Curry)", category: "Dals & Curries", unit: "1 bowl", calories: 250 },
  { id: "dc-5", name: "Paneer Butter Masala", category: "Dals & Curries", unit: "1 bowl", calories: 320 },
  { id: "dc-6", name: "Palak Paneer", category: "Dals & Curries", unit: "1 bowl", calories: 260 },
  { id: "dc-7", name: "Chicken Curry", category: "Dals & Curries", unit: "1 bowl (200g)", calories: 300 },
  { id: "dc-8", name: "Butter Chicken", category: "Dals & Curries", unit: "1 bowl", calories: 380 },
  { id: "dc-9", name: "Fish Curry", category: "Dals & Curries", unit: "1 bowl", calories: 250 },
  { id: "dc-10", name: "Egg Curry (2 eggs)", category: "Dals & Curries", unit: "1 bowl", calories: 220 },
  { id: "dc-11", name: "Mixed Vegetable Curry", category: "Dals & Curries", unit: "1 bowl", calories: 150 },
  { id: "dc-12", name: "Bhindi Fry (Okra)", category: "Dals & Curries", unit: "1 bowl", calories: 140 },
  { id: "dc-13", name: "Papad (roasted)", category: "Dals & Curries", unit: "1 piece", calories: 35 },
  { id: "dc-14", name: "Raita", category: "Dals & Curries", unit: "1 bowl", calories: 80 },

  // Snacks
  { id: "sn-1", name: "Samosa", category: "Snacks", unit: "1 piece", calories: 260 },
  { id: "sn-2", name: "Pakora / Bhaji", category: "Snacks", unit: "5-6 pieces", calories: 200 },
  { id: "sn-3", name: "Dhokla", category: "Snacks", unit: "2 pieces", calories: 160 },
  { id: "sn-4", name: "Bhel Puri", category: "Snacks", unit: "1 plate", calories: 200 },
  { id: "sn-5", name: "Pani Puri", category: "Snacks", unit: "6 pieces", calories: 150 },
  { id: "sn-6", name: "Sev Puri", category: "Snacks", unit: "1 plate", calories: 220 },
  { id: "sn-7", name: "Vada Pav", category: "Snacks", unit: "1 piece", calories: 290 },
  { id: "sn-8", name: "Veg Grilled Sandwich", category: "Snacks", unit: "1 sandwich", calories: 250 },
  { id: "sn-9", name: "Namkeen / Mixture", category: "Snacks", unit: "1 small bowl (30g)", calories: 150 },
  { id: "sn-10", name: "Roasted Chana", category: "Snacks", unit: "1 bowl (30g)", calories: 120 },
  { id: "sn-11", name: "Kachori", category: "Snacks", unit: "1 piece", calories: 220 },

  // Sweets
  { id: "sw-1", name: "Gulab Jamun", category: "Sweets", unit: "1 piece", calories: 150 },
  { id: "sw-2", name: "Rasgulla", category: "Sweets", unit: "1 piece", calories: 106 },
  { id: "sw-3", name: "Jalebi", category: "Sweets", unit: "1 piece", calories: 150 },
  { id: "sw-4", name: "Besan Barfi", category: "Sweets", unit: "1 piece", calories: 180 },
  { id: "sw-5", name: "Besan Ladoo", category: "Sweets", unit: "1 piece", calories: 180 },
  { id: "sw-6", name: "Kheer", category: "Sweets", unit: "1 bowl", calories: 200 },
  { id: "sw-7", name: "Gajar Ka Halwa", category: "Sweets", unit: "1 bowl", calories: 250 },

  // Beverages
  { id: "bv-1", name: "Tea with Milk & Sugar", category: "Beverages", unit: "1 cup", calories: 60 },
  { id: "bv-2", name: "Coffee with Milk & Sugar", category: "Beverages", unit: "1 cup", calories: 70 },
  { id: "bv-3", name: "Sweet Lassi", category: "Beverages", unit: "1 glass", calories: 200 },
  { id: "bv-4", name: "Buttermilk / Chaas", category: "Beverages", unit: "1 glass", calories: 40 },
  { id: "bv-5", name: "Fresh Lime Soda", category: "Beverages", unit: "1 glass", calories: 80 },
  { id: "bv-6", name: "Coconut Water", category: "Beverages", unit: "1 glass", calories: 45 },
  { id: "bv-7", name: "Protein Shake", category: "Beverages", unit: "1 scoop with water", calories: 120 },

  // Fruits
  { id: "fr-1", name: "Banana", category: "Fruits", unit: "1 medium", calories: 105 },
  { id: "fr-2", name: "Apple", category: "Fruits", unit: "1 medium", calories: 95 },
  { id: "fr-3", name: "Mango", category: "Fruits", unit: "1 medium", calories: 150 },
  { id: "fr-4", name: "Papaya", category: "Fruits", unit: "1 cup", calories: 60 },
  { id: "fr-5", name: "Orange", category: "Fruits", unit: "1 medium", calories: 62 },
  { id: "fr-6", name: "Grapes", category: "Fruits", unit: "1 cup", calories: 100 },
  { id: "fr-7", name: "Guava", category: "Fruits", unit: "1 medium", calories: 68 },
  { id: "fr-8", name: "Watermelon", category: "Fruits", unit: "1 cup", calories: 46 },

  // Dairy, Eggs & Protein
  { id: "dp-1", name: "Boiled Egg", category: "Dairy, Eggs & Protein", unit: "1 piece", calories: 78 },
  { id: "dp-2", name: "Curd / Yogurt", category: "Dairy, Eggs & Protein", unit: "1 bowl (150g)", calories: 100 },
  { id: "dp-3", name: "Full Cream Milk", category: "Dairy, Eggs & Protein", unit: "1 glass (200ml)", calories: 130 },
  { id: "dp-4", name: "Paneer (raw)", category: "Dairy, Eggs & Protein", unit: "100g", calories: 265 },
  { id: "dp-5", name: "Grilled Chicken Breast", category: "Dairy, Eggs & Protein", unit: "100g", calories: 165 },
  { id: "dp-6", name: "Almonds", category: "Dairy, Eggs & Protein", unit: "10 pieces", calories: 70 },
  { id: "dp-7", name: "Roasted Peanuts", category: "Dairy, Eggs & Protein", unit: "1 small bowl (30g)", calories: 170 },
  { id: "dp-8", name: "Sprouts Salad", category: "Dairy, Eggs & Protein", unit: "1 bowl", calories: 100 },
];
