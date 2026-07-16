const products = [
  {
    id: 1,
    name: "Red Lentils (பருப்பு)",
    category: "Pulses",
    price: 120,
    unit: "500g",
    nutritionalInfo: {
      protein: "12g",
      fiber: "11g",
      calories: 230
    },
    benefits: ["High protein", "Rich in iron", "Good for digestion"],
    suitableFor: {
      bodyTypes: ["All"],
      healthConditions: ["Anemia", "Protein deficiency"],
      professions: ["Athletes", "General"]
    },
    complementaryProducts: [5, 12], // Sambar powder, Rice
    seasonality: "All year",
    image: "red_lentils.jpg"
  },
  {
    id: 2,
    name: "Horse Gram (கொள்ளு)",
    category: "Pulses",
    price: 90,
    unit: "500g",
    nutritionalInfo: {
      protein: "22g",
      fiber: "15g",
      calories: 320
    },
    benefits: ["Weight loss", "Reduces cholesterol", "High protein"],
    suitableFor: {
      bodyTypes: ["Overweight"],
      healthConditions: ["Obesity", "High cholesterol"],
      professions: ["Sedentary workers", "Office workers"]
    },
    complementaryProducts: [8], // Turmeric powder
    seasonality: "Winter",
    image: "horsegram_lentils.jpg"
  },
  {
    id: 3,
    name: "Sesame Seeds (எள்ளு)",
    category: "Seeds",
    price: 150,
    unit: "250g",
    nutritionalInfo: {
      protein: "18g",
      fiber: "12g",
      calories: 570
    },
    benefits: ["Weight gain", "Bone health", "Rich in calcium"],
    suitableFor: {
      bodyTypes: ["Underweight", "Lean"],
      healthConditions: ["Calcium deficiency", "Osteoporosis"],
      professions: ["Athletes", "Growing children"]
    },
    complementaryProducts: [4, 9], // Jaggery, Coconut oil
    seasonality: "All year",
    image: "sesame_seeds.jpg"
  },
  {
    id: 4,
    name: "Jaggery (கருப்பட்டி)",
    category: "Sweeteners",
    price: 80,
    unit: "500g",
    nutritionalInfo: {
      sugar: "98g",
      iron: "11mg",
      calories: 380
    },
    benefits: ["Natural sweetener", "Rich in iron", "Cleanses liver"],
    suitableFor: {
      bodyTypes: ["All"],
      healthConditions: ["Anemia", "Low energy"],
      professions: ["Physical laborers", "Athletes"]
    },
    complementaryProducts: [3], // Sesame seeds
    seasonality: "Winter",
    image: "jaggery_powder.jpg"
  },
  {
    id: 5,
    name: "Sambar Powder (சாம்பார் தூள்)",
    category: "Spices",
    price: 130,
    unit: "200g",
    nutritionalInfo: {
      calories: 120,
      fiber: "4g"
    },
    benefits: ["Aids digestion", "Anti-inflammatory", "Adds flavor"],
    suitableFor: {
      bodyTypes: ["All"],
      healthConditions: ["Digestion issues"],
      professions: ["General"]
    },
    complementaryProducts: [1, 12], // Red lentils, Rice
    seasonality: "All year",
    image: "sambar_powder.jpg"
  },
  {
    id: 6,
    name: "Moringa Powder (முருங்கை பொடி)",
    category: "Superfoods",
    price: 220,
    unit: "100g",
    nutritionalInfo: {
      protein: "9g",
      fiber: "12g",
      calcium: "185mg",
      calories: 60
    },
    benefits: ["Regulates blood sugar", "High in antioxidants", "Reduces inflammation"],
    suitableFor: {
      bodyTypes: ["All"],
      healthConditions: ["Diabetes", "Inflammation", "High blood pressure"],
      professions: ["Senior citizens", "Office workers"]
    },
    complementaryProducts: [10], // Honey
    seasonality: "All year",
    image: "A_close-up_image_of_vibrant_green_moringa_leaf_pow.jpg"
  },
  {
    id: 7,
    name: "Custard Apple (சீதாப்பழம்)",
    category: "Fruits",
    price: 180,
    unit: "500g",
    nutritionalInfo: {
      fiber: "7g",
      vitamin_c: "34mg",
      calories: 150
    },
    benefits: ["Boosts immunity", "Anti-cancer properties", "Improves vision"],
    suitableFor: {
      bodyTypes: ["All"],
      healthConditions: ["Cancer", "Weak immunity"],
      professions: ["General"]
    },
    complementaryProducts: [10], // Honey
    seasonality: "Autumn",
    image: "A_close-up_image_of_a_ripe_custard_apple.jpg"
  },
  {
    id: 8,
    name: "Turmeric Powder (மஞ்சள் தூள்)",
    category: "Spices",
    price: 60,
    unit: "100g",
    nutritionalInfo: {
      curcumin: "3g",
      calories: 30
    },
    benefits: ["Anti-inflammatory", "Antiseptic", "Immunity booster"],
    suitableFor: {
      bodyTypes: ["All"],
      healthConditions: ["Inflammation", "Skin problems", "Joint pain"],
      professions: ["General"]
    },
    complementaryProducts: [9], // Coconut oil
    seasonality: "All year",
    image: "turmeric_powder.jpg"
  },
  {
    id: 9,
    name: "Cold-Pressed Coconut Oil (தேங்காய் எண்ணெய்)",
    category: "Oils",
    price: 350,
    unit: "500ml",
    nutritionalInfo: {
      fat: "46g",
      calories: 440
    },
    benefits: ["Good for skin", "Hair health", "Cooking benefits"],
    suitableFor: {
      bodyTypes: ["All"],
      healthConditions: ["Dry skin", "Hair fall"],
      professions: ["General"]
    },
    complementaryProducts: [3, 8], // Sesame seeds, Turmeric powder
    seasonality: "All year",
    image: "A_collection_of_oil_bottles,_including_olive_oil,_.jpg"
  },
  {
    id: 10,
    name: "Organic Honey (தேன்)",
    category: "Sweeteners",
    price: 300,
    unit: "250g",
    nutritionalInfo: {
      sugar: "17g",
      calories: 300
    },
    benefits: ["Natural sweetener", "Antibacterial", "Soothes throat"],
    suitableFor: {
      bodyTypes: ["All"],
      healthConditions: ["Cough", "Cold", "Low immunity"],
      professions: ["Singers", "Teachers", "General"]
    },
    complementaryProducts: [6, 7], // Moringa powder, Custard apple
    seasonality: "All year",
    image: "A_small_glass_jar_filled_with_dark,_sticky,_and_gl.jpg"
  },
  {
    id: 11,
    name: "Raisins (உலர் திராட்சை)",
    category: "Dry Fruits",
    price: 220,
    unit: "250g",
    nutritionalInfo: {
      sugar: "65g",
      iron: "1.9mg",
      calories: 300
    },
    benefits: ["Natural energy source", "Rich in antioxidants", "Improves bone health"],
    suitableFor: {
      bodyTypes: ["Underweight", "Normal"],
      healthConditions: ["Anemia", "Constipation"],
      professions: ["Students", "Athletes"]
    },
    complementaryProducts: [14], // Almonds
    seasonality: "All year",
    image: "premium_raisins.jpg"
  },
  {
    id: 12,
    name: "Traditional Rice Varieties (பாரம்பரிய அரிசி)",
    category: "Grains",
    price: 150,
    unit: "1kg",
    nutritionalInfo: {
      carbs: "77g",
      protein: "7g",
      calories: 360
    },
    benefits: ["Low glycemic index", "Rich in nutrients", "Easier to digest"],
    suitableFor: {
      bodyTypes: ["All"],
      healthConditions: ["Diabetes", "Digestive issues"],
      professions: ["General"]
    },
    complementaryProducts: [1, 5], // Red lentils, Sambar powder
    seasonality: "All year",
    image: "grains.jpg"
  },
  {
    id: 13,
    name: "Fresh Spinach (கீரை)",
    category: "Vegetables",
    price: 40,
    unit: "250g",
    nutritionalInfo: {
      iron: "2.7mg",
      vitamin_a: "469mcg",
      calories: 23
    },
    benefits: ["Iron-rich", "Good for eyes", "Blood purifier"],
    suitableFor: {
      bodyTypes: ["All"],
      healthConditions: ["Anemia", "Vision problems"],
      professions: ["General"]
    },
    complementaryProducts: [8, 9], // Turmeric powder, Coconut oil
    seasonality: "Monsoon, Winter",
    image: "A_close-up_image_of_fresh_spinach_leaves_in_a_wove.jpg"
  },
  {
    id: 14,
    name: "Almonds (பாதாம்)",
    category: "Dry Fruits",
    price: 380,
    unit: "250g",
    nutritionalInfo: {
      protein: "21g",
      fat: "49g",
      calories: 575
    },
    benefits: ["Brain health", "Heart health", "Weight management"],
    suitableFor: {
      bodyTypes: ["All"],
      healthConditions: ["Cholesterol", "Diabetes"],
      professions: ["Students", "Software engineers", "Mental workers"]
    },
    complementaryProducts: [11], // Raisins
    seasonality: "All year",
    image: "organic_almonds.jpg"
  },
  {
    id: 15,
    name: "Milk Soap (பால் சோப்பு)",
    category: "Cosmetics",
    price: 120,
    unit: "100g",
    benefits: ["Moisturizing", "Gentle cleansing", "Natural ingredients"],
    suitableFor: {
      skinTypes: ["Dry", "Normal", "Sensitive"],
      concerns: ["Dryness", "Sensitivity"]
    },
    complementaryProducts: [16], // Face oil
    seasonality: "All year",
    image: "A_smooth,_creamy_white_goat_milk_soap_bar_placed_o.jpg"
  },
  {
    id: 16,
    name: "Natural Face Oil (முக எண்ணெய்)",
    category: "Cosmetics",
    price: 280,
    unit: "30ml",
    benefits: ["Deep moisturization", "Anti-aging", "Skin repair"],
    suitableFor: {
      skinTypes: ["Dry", "Mature", "Normal"],
      concerns: ["Aging", "Dryness", "Dullness"]
    },
    complementaryProducts: [15], // Milk soap
    seasonality: "All year",
    image: "A_glass_bottle_of_herbal_hair_oil_with_a_dark_gree.jpg"
  },
  {
    id: 17,
    name: "Charcoal Soap (கரி சோப்பு)",
    category: "Cosmetics",
    price: 150,
    unit: "100g",
    benefits: ["Deep cleansing", "Removes excess oil", "Detoxifies skin"],
    suitableFor: {
      skinTypes: ["Oily", "Combination", "Acne-prone"],
      concerns: ["Acne", "Oiliness", "Blackheads"]
    },
    complementaryProducts: [18], // Face scrub
    seasonality: "All year",
    image: "A_close-up_photo_of_an_activated_charcoal_soap_bar.jpg"
  },
  {
    id: 18,
    name: "Natural Face Scrub (முக ஸ்க்ரப்)",
    category: "Cosmetics",
    price: 220,
    unit: "100g",
    benefits: ["Exfoliation", "Removes dead skin", "Brightens complexion"],
    suitableFor: {
      skinTypes: ["All"],
      concerns: ["Dullness", "Rough texture", "Blackheads"]
    },
    complementaryProducts: [17, 15], // Charcoal soap, Milk soap
    seasonality: "All year",
    image: "A_collection_of_natural_cosmetic_products,_includi.jpg"
  },
  {
    id: 19,
    name: "Coconut Water (இளநீர்)",
    category: "Beverages",
    price: 50,
    unit: "1 piece",
    nutritionalInfo: {
      calories: 46,
      potassium: "600mg"
    },
    benefits: ["Natural electrolytes", "Hydration", "Low calories"],
    suitableFor: {
      bodyTypes: ["All"],
      healthConditions: ["Dehydration", "Low electrolytes"],
      professions: ["Athletes", "Outdoor workers", "General"]
    },
    complementaryProducts: [],
    seasonality: "Summer",
    image: "A_close-up_image_of_a_fresh_tender_coconut,_partia.jpg"
  },
  {
    id: 20,
    name: "Dark Chocolate (டார்க் சாக்லேட்)",
    category: "Snacks",
    price: 200,
    unit: "100g",
    nutritionalInfo: {
      calories: 580,
      fat: "40g",
      sugar: "24g"
    },
    benefits: ["Antioxidant-rich", "Mood enhancer", "Energy booster"],
    suitableFor: {
      bodyTypes: ["All"],
      healthConditions: ["Low energy", "Mood swings"],
      professions: ["Software engineers", "Students", "Creative workers"]
    },
    complementaryProducts: [14], // Almonds
    seasonality: "All year",
    image: "A_close-up_of_a_rich,_dark_chocolate_bar_with_a_gl.jpg"
  }
];
// User profiles for testing
const userProfiles = [
  {
    id: 4,
    name: "Raj Kumar",
    age: 45,
    gender: "Male",
    height: 175, // cm
    weight: 85, // kg
    bmi: 27.8, // Overweight
    healthConditions: ["Diabetes", "High cholesterol"],
    profession: "Software Engineer",
    purchaseHistory: [1, 5, 12, 6],
    skinType: "Normal"
  },
  {
    id: 2,
    name: "Priya Singh",
    age: 28,
    gender: "Female",
    height: 162, // cm
    weight: 52, // kg
    bmi: 19.8, // Normal
    healthConditions: ["Anemia"],
    profession: "Teacher",
    purchaseHistory: [13, 7, 10, 15, 16],
    skinType: "Dry"
  },
  {
    id: 3,
    name: "Karthik Reddy",
    age: 32,
    gender: "Male",
    height: 180, // cm
    weight: 62, // kg
    bmi: 19.1, // Underweight
    healthConditions: [],
    profession: "Athlete",
    purchaseHistory: [3, 4, 11, 14, 19],
    skinType: "Normal"
  },
  {
    id: 1,
    name: "Lakshmi Menon",
    age: 55,
    gender: "Female",
    height: 158, // cm
    weight: 78, // kg
    bmi: 31.2, // Obese
    healthConditions: ["Joint pain", "High blood pressure"],
    profession: "Homemaker",
    purchaseHistory: [2, 8, 9, 17, 18],
    skinType: "Oily"
  }
];

// Export the data for use in our application
module.exports = {
  products,
  userProfiles
};