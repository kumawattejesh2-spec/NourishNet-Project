import { MealType } from "../types/domain.types";

export interface SeedDishDef {
  id: string;
  name: string;
  category: "main" | "side" | "bread" | "rice" | "dessert" | "breakfast" | "snacks" | "beverage";
  mealCategories: MealType[];
  description: string;
  isVegetarian: boolean;
  calories: number;
  dietaryTags: string[];
  ingredients: string[];
}

export const MEAL_TIMINGS = {
  breakfast: "08:00 AM – 09:00 AM",
  lunch: "12:00 PM – 02:00 PM",
  snacks: "05:00 PM – 06:00 PM", // High Tea
  dinner: "08:00 PM – 10:00 PM"
};

export const COMMON_DAILY_ITEMS: Record<MealType, string[]> = {
  breakfast: [
    "White Bread",
    "Butter",
    "Mixed Fruit",
    "Jam",
    "Cornflakes",
    "Hot Milk",
    "Tea",
    "Coffee Powder",
    "Bournvita",
    "Seasonal Fruits"
  ],
  lunch: [
    "Salad (Cucumber, Carrot, Onion)",
    "Lemon Slice",
    "Fryums/Papad",
    "Roti/Puri",
    "Pickle"
  ],
  snacks: [
    "Tea",
    "Coffee",
    "Milk",
    "Ketchup/Chutney"
  ],
  dinner: [
    "Onion",
    "Lemon Slice",
    "Fryums/Papad",
    "Roti/Puri/Paratha",
    "Achar"
  ]
};

export const SEED_DISHES: SeedDishDef[] = [
  // Monday - 30 Nov 2026
  { id: "dish-mix-veg-paratha", name: "Mix Veg Paratha", category: "breakfast", mealCategories: ["breakfast"], description: "Whole wheat flatbread stuffed with spiced seasonal vegetables.", isVegetarian: true, calories: 290, dietaryTags: ["Vegetarian", "High Fiber"], ingredients: ["Wheat Flour", "Potato", "Carrot", "Green Peas", "Cooking Oil"] },
  { id: "dish-curd", name: "Curd", category: "side", mealCategories: ["breakfast", "lunch", "dinner"], description: "Freshly set plain probiotic yogurt.", isVegetarian: true, calories: 95, dietaryTags: ["Vegetarian", "Probiotic", "Cooling"], ingredients: ["Milk"] },
  { id: "dish-malai-kofta", name: "Malai Kofta", category: "main", mealCategories: ["lunch"], description: "Soft cottage cheese and potato dumplings in rich creamy tomato gravy.", isVegetarian: true, calories: 360, dietaryTags: ["Vegetarian", "Rich"], ingredients: ["Fresh Paneer", "Potato", "Tomato", "Cream", "Cashew"] },
  { id: "dish-lobhia", name: "Lobhia", category: "main", mealCategories: ["lunch"], description: "Black-eyed peas simmered in onion-tomato masala.", isVegetarian: true, calories: 210, dietaryTags: ["Vegetarian", "High Protein"], ingredients: ["Lobhia Beans", "Onion", "Tomato", "Spices"] },
  { id: "dish-daal", name: "Daal", category: "main", mealCategories: ["lunch", "dinner"], description: "Classic homestyle yellow lentil curry tempered with cumin.", isVegetarian: true, calories: 175, dietaryTags: ["Vegetarian", "High Protein", "Gluten Free"], ingredients: ["Toor Dal", "Cumin", "Turmeric", "Ghee"] },
  { id: "dish-rice", name: "Rice", category: "rice", mealCategories: ["lunch", "dinner"], description: "Steamed fluffy long-grain white rice.", isVegetarian: true, calories: 205, dietaryTags: ["Vegetarian", "Gluten Free"], ingredients: ["Basmati Rice"] },
  { id: "dish-nimbupaani", name: "Nimbupaani", category: "beverage", mealCategories: ["lunch"], description: "Refreshing chilled fresh lemon cooler with roasted cumin and black salt.", isVegetarian: true, calories: 45, dietaryTags: ["Vegetarian", "Hydrating"], ingredients: ["Lemon", "Sugar", "Black Salt"] },
  { id: "dish-sweet-corn", name: "Sweet Corn", category: "snacks", mealCategories: ["snacks"], description: "Steamed sweet corn kernels tossed with butter, chaat masala and lime.", isVegetarian: true, calories: 160, dietaryTags: ["Vegetarian", "Light"], ingredients: ["Sweet Corn", "Butter", "Lemon"] },
  { id: "dish-idli", name: "Idli", category: "main", mealCategories: ["dinner"], description: "Steamed fermented rice and lentil cakes.", isVegetarian: true, calories: 140, dietaryTags: ["Vegetarian", "Healthy", "Low Oil"], ingredients: ["Idli Rice", "Urad Dal"] },
  { id: "dish-uttapam", name: "Uttapam", category: "main", mealCategories: ["dinner"], description: "Thick savory South Indian pancake topped with onions and tomatoes.", isVegetarian: true, calories: 210, dietaryTags: ["Vegetarian", "Fermented"], ingredients: ["Idli Rice", "Urad Dal", "Onion", "Tomato"] },
  { id: "dish-sambhar", name: "Sambhar", category: "side", mealCategories: ["breakfast", "dinner"], description: "Tangy lentil and vegetable stew with tamarind and curry leaves.", isVegetarian: true, calories: 130, dietaryTags: ["Vegetarian", "High Protein"], ingredients: ["Toor Dal", "Tamarind", "Drumstick", "Onion"] },
  { id: "dish-peanut-chutney", name: "Peanut Chutney", category: "side", mealCategories: ["dinner"], description: "Roasted peanut chutney tempered with mustard seeds and curry leaves.", isVegetarian: true, calories: 110, dietaryTags: ["Vegetarian", "Gluten Free"], ingredients: ["Peanuts", "Garlic", "Green Chili"] },
  { id: "dish-lemon-rice", name: "Lemon Rice", category: "rice", mealCategories: ["dinner"], description: "Zesty South Indian tempered rice with peanuts, turmeric and fresh lemon.", isVegetarian: true, calories: 230, dietaryTags: ["Vegetarian", "Gluten Free"], ingredients: ["Basmati Rice", "Lemon", "Peanuts", "Mustard Seeds"] },

  // Tuesday - 01 Dec 2026
  { id: "dish-poha", name: "Poha", category: "breakfast", mealCategories: ["breakfast"], description: "Flattened rice cooked with mustard seeds, curry leaves, peanuts and lemon.", isVegetarian: true, calories: 220, dietaryTags: ["Vegetarian", "Light", "Healthy"], ingredients: ["Flattened Rice (Poha)", "Peanuts", "Onion", "Lemon"] },
  { id: "dish-rajma", name: "Rajma", category: "main", mealCategories: ["lunch"], description: "Slow-cooked red kidney beans in thick spiced tomato-onion gravy.", isVegetarian: true, calories: 260, dietaryTags: ["Vegetarian", "High Protein"], ingredients: ["Rajma (Kidney Beans)", "Tomato", "Onion", "Ginger"] },
  { id: "dish-aloo-gobhi", name: "Aloo Gobhi", category: "main", mealCategories: ["lunch"], description: "Dry-roasted cauliflower florets and potatoes with turmeric and cumin.", isVegetarian: true, calories: 190, dietaryTags: ["Vegetarian", "Gluten Free"], ingredients: ["Potato", "Cauliflower", "Turmeric", "Cooking Oil"] },
  { id: "dish-rasam", name: "Rasam", category: "side", mealCategories: ["lunch"], description: "Aromatic pepper-tamarind broth infused with garlic and coriander.", isVegetarian: true, calories: 70, dietaryTags: ["Vegetarian", "Digestive"], ingredients: ["Tomato", "Tamarind", "Black Pepper"] },
  { id: "dish-aloo-pyaz-sandwich", name: "Aloo Pyaz Sandwich", category: "snacks", mealCategories: ["snacks"], description: "Toasted sandwich filled with spiced mashed potato and crisp onions.", isVegetarian: true, calories: 250, dietaryTags: ["Vegetarian"], ingredients: ["White Bread", "Potato", "Onion", "Butter"] },
  { id: "dish-dum-aloo", name: "Dum Aloo", category: "main", mealCategories: ["dinner"], description: "Baby potatoes simmered in rich Kashmiri-style spiced yogurt gravy.", isVegetarian: true, calories: 280, dietaryTags: ["Vegetarian"], ingredients: ["Potato", "Tomato", "Milk", "Cooking Oil"] },
  { id: "dish-kale-chane", name: "Kale Chane", category: "main", mealCategories: ["dinner"], description: "Black chickpeas cooked in tangy dry-masala gravy.", isVegetarian: true, calories: 240, dietaryTags: ["Vegetarian", "High Protein"], ingredients: ["Black Chickpeas", "Onion", "Tomato"] },
  { id: "dish-suji-halwa", name: "Suji Halwa", category: "dessert", mealCategories: ["dinner"], description: "Warm semolina pudding slow-roasted in ghee with cardamom.", isVegetarian: true, calories: 310, dietaryTags: ["Vegetarian", "Sweet"], ingredients: ["Semolina (Suji)", "Ghee", "Sugar"] },

  // Wednesday - 02 Dec 2026
  { id: "dish-daal-pakwaan", name: "Daal Pakwaan", category: "breakfast", mealCategories: ["breakfast"], description: "Crisp spiced flatbread served with rich chana dal and tamarind chutney.", isVegetarian: true, calories: 330, dietaryTags: ["Vegetarian"], ingredients: ["Chana Dal", "Refined Flour", "Cooking Oil", "Cumin"] },
  { id: "dish-pindi-chole", name: "Pindi Chole", category: "main", mealCategories: ["lunch"], description: "Amritsari-style dark spiced chickpeas with dry mango and tea-leaf aroma.", isVegetarian: true, calories: 275, dietaryTags: ["Vegetarian", "High Protein"], ingredients: ["Kabuli Chana", "Onion", "Tomato", "Spices"] },
  { id: "dish-moong-green-soya", name: "Moong and Green Soya", category: "main", mealCategories: ["lunch"], description: "Protein-rich green moong and soya granules sauteed with mild spices.", isVegetarian: true, calories: 225, dietaryTags: ["Vegetarian", "High Protein", "Healthy"], ingredients: ["Green Moong", "Soya Granules", "Onion", "Tomato"] },
  { id: "dish-puri", name: "Puri", category: "bread", mealCategories: ["lunch"], description: "Golden puffed whole wheat deep-fried Indian bread.", isVegetarian: true, calories: 165, dietaryTags: ["Vegetarian"], ingredients: ["Wheat Flour", "Cooking Oil"] },
  { id: "dish-rice-kheer", name: "Rice Kheer", category: "dessert", mealCategories: ["lunch"], description: "Slow-simmered creamy milk and basmati rice pudding with cardamom.", isVegetarian: true, calories: 265, dietaryTags: ["Vegetarian", "Sweet"], ingredients: ["Basmati Rice", "Milk", "Sugar"] },
  { id: "dish-sev-mumra", name: "Sev Mumra", category: "snacks", mealCategories: ["snacks"], description: "Crunchy puffed rice tossed with chickpea sev, peanuts and spices.", isVegetarian: true, calories: 170, dietaryTags: ["Vegetarian", "Light"], ingredients: ["Puffed Rice (Mumra)", "Sev", "Peanuts"] },
  { id: "dish-paneer-toofani", name: "Paneer Toofani", category: "main", mealCategories: ["dinner"], description: "Cottage cheese cubes cooked in bold spiced tomato-capsicum masala.", isVegetarian: true, calories: 350, dietaryTags: ["Vegetarian", "Spicy"], ingredients: ["Fresh Paneer", "Tomato", "Capsicum", "Onion"] },
  { id: "dish-daal-makhni", name: "Daal Makhni", category: "main", mealCategories: ["dinner"], description: "Whole black lentils simmered overnight with butter, cream and tomatoes.", isVegetarian: true, calories: 320, dietaryTags: ["Vegetarian", "Rich"], ingredients: ["Urad Dal", "Rajma (Kidney Beans)", "Butter", "Cream", "Tomato"] },
  { id: "dish-jeera-rice", name: "Jeera Rice", category: "rice", mealCategories: ["dinner"], description: "Fragrant basmati rice tempered with roasted cumin seeds and ghee.", isVegetarian: true, calories: 220, dietaryTags: ["Vegetarian", "Gluten Free"], ingredients: ["Basmati Rice", "Cumin", "Ghee"] },
  { id: "dish-egg-curry", name: "Egg Curry", category: "main", mealCategories: ["dinner"], description: "Boiled eggs simmered in homestyle spiced onion-tomato gravy.", isVegetarian: false, calories: 295, dietaryTags: ["Non-Vegetarian", "High Protein"], ingredients: ["Eggs", "Onion", "Tomato", "Cooking Oil"] },

  // Thursday - 03 Dec 2026
  { id: "dish-methi-thepla", name: "Methi Thepla", category: "breakfast", mealCategories: ["breakfast"], description: "Soft Gujarati flatbreads spiced with fresh fenugreek leaves and turmeric.", isVegetarian: true, calories: 240, dietaryTags: ["Vegetarian", "Healthy"], ingredients: ["Wheat Flour", "Fresh Fenugreek (Methi)", "Curd", "Cooking Oil"] },
  { id: "dish-lehsun-chutney", name: "Lehsun Chutney", category: "side", mealCategories: ["breakfast"], description: "Bold roasted garlic and red chili chutney.", isVegetarian: true, calories: 60, dietaryTags: ["Vegetarian", "Spicy"], ingredients: ["Garlic", "Red Chili", "Cooking Oil"] },
  { id: "dish-cabbage-matar", name: "Cabbage Matar", category: "main", mealCategories: ["lunch"], description: "Stir-fried shredded cabbage and green peas with mild cumin.", isVegetarian: true, calories: 145, dietaryTags: ["Vegetarian", "Healthy", "Low Oil"], ingredients: ["Cabbage", "Green Peas", "Turmeric"] },
  { id: "dish-moong-masala", name: "Moong Masala", category: "main", mealCategories: ["lunch"], description: "Spiced whole green moong beans cooked in tomato-onion gravy.", isVegetarian: true, calories: 210, dietaryTags: ["Vegetarian", "High Protein"], ingredients: ["Green Moong", "Onion", "Tomato"] },
  { id: "dish-buttermilk", name: "Buttermilk", category: "beverage", mealCategories: ["lunch"], description: "Chilled spiced chaas with roasted cumin and mint.", isVegetarian: true, calories: 55, dietaryTags: ["Vegetarian", "Probiotic", "Cooling"], ingredients: ["Milk", "Cumin", "Mint"] },
  { id: "dish-mix-pakoda", name: "Mix Pakoda", category: "snacks", mealCategories: ["snacks"], description: "Crispy gram-flour fritters of onion, potato and spinach.", isVegetarian: true, calories: 260, dietaryTags: ["Vegetarian"], ingredients: ["Besan (Gram Flour)", "Potato", "Onion", "Cooking Oil"] },
  { id: "dish-makki-roti", name: "Makki ki Roti", category: "bread", mealCategories: ["dinner"], description: "Traditional golden maize-flour flatbread brushed with ghee.", isVegetarian: true, calories: 195, dietaryTags: ["Vegetarian", "Gluten Free"], ingredients: ["Maize Flour (Makki)", "Ghee"] },
  { id: "dish-sarso-saag", name: "Sarso Ka Saag", category: "main", mealCategories: ["dinner"], description: "Slow-cooked mustard greens and spinach tempered with garlic and butter.", isVegetarian: true, calories: 210, dietaryTags: ["Vegetarian", "Healthy", "Iron Rich"], ingredients: ["Mustard Greens (Sarson)", "Spinach", "Butter", "Garlic"] },
  { id: "dish-daal-tadka", name: "Daal Tadka", category: "main", mealCategories: ["dinner"], description: "Yellow lentils finished with sizzling garlic-cumin tadka.", isVegetarian: true, calories: 185, dietaryTags: ["Vegetarian", "High Protein"], ingredients: ["Toor Dal", "Cumin", "Garlic", "Ghee"] },
  { id: "dish-coriander-tadka-rice", name: "Coriander Tadka Rice", category: "rice", mealCategories: ["dinner"], description: "Steamed rice tossed with fresh coriander, cumin and mild ghee.", isVegetarian: true, calories: 215, dietaryTags: ["Vegetarian", "Gluten Free"], ingredients: ["Basmati Rice", "Coriander", "Cumin"] },

  // Friday - 04 Dec 2026
  { id: "dish-upma", name: "Upma", category: "breakfast", mealCategories: ["breakfast"], description: "Savory roasted semolina cooked with vegetables, mustard seeds and curry leaves.", isVegetarian: true, calories: 215, dietaryTags: ["Vegetarian", "Healthy", "Low Oil"], ingredients: ["Semolina (Suji)", "Carrot", "Green Peas", "Mustard Seeds"] },
  { id: "dish-daal-palak", name: "Daal Palak", category: "main", mealCategories: ["lunch"], description: "Nutritious yellow lentils simmered with fresh chopped spinach.", isVegetarian: true, calories: 190, dietaryTags: ["Vegetarian", "High Protein", "Healthy"], ingredients: ["Toor Dal", "Spinach", "Garlic", "Cumin"] },
  { id: "dish-mix-veg", name: "Mix Veg", category: "main", mealCategories: ["lunch"], description: "Seasonal mixed vegetables sauteed in aromatic Indian masala.", isVegetarian: true, calories: 175, dietaryTags: ["Vegetarian", "Healthy"], ingredients: ["Carrot", "Green Peas", "Potato", "Cauliflower"] },
  { id: "dish-khaman", name: "Khaman", category: "snacks", mealCategories: ["snacks"], description: "Soft steamed gram-flour sponge tempered with mustard seeds and green chilies.", isVegetarian: true, calories: 180, dietaryTags: ["Vegetarian", "Healthy", "Low Oil"], ingredients: ["Besan (Gram Flour)", "Mustard Seeds", "Lemon", "Sugar"] },
  { id: "dish-green-chutney", name: "Green Chutney", category: "side", mealCategories: ["snacks"], description: "Fresh coriander and mint chutney with green chili and lemon.", isVegetarian: true, calories: 30, dietaryTags: ["Vegetarian"], ingredients: ["Coriander", "Mint", "Lemon"] },
  { id: "dish-lauki-tamatar", name: "Lauki Tamatar", category: "main", mealCategories: ["dinner"], description: "Light bottle gourd curry cooked in mild tomato-cumin gravy.", isVegetarian: true, calories: 130, dietaryTags: ["Vegetarian", "Healthy", "Low Oil"], ingredients: ["Bottle Gourd (Lauki)", "Tomato", "Cumin"] },
  { id: "dish-white-matar-masala", name: "White Matar Masala", category: "main", mealCategories: ["dinner"], description: "Spiced dried white peas cooked in rich onion-tomato gravy.", isVegetarian: true, calories: 235, dietaryTags: ["Vegetarian", "High Protein"], ingredients: ["White Peas (Matar)", "Onion", "Tomato"] },
  { id: "dish-boondi", name: "Boondi", category: "side", mealCategories: ["dinner"], description: "Crisp spiced gram-flour pearls served as a side or with raita.", isVegetarian: true, calories: 120, dietaryTags: ["Vegetarian"], ingredients: ["Besan (Gram Flour)", "Cooking Oil"] },

  // Saturday - 05 Dec 2026
  { id: "dish-besan-chilla", name: "Besan Chilla", category: "breakfast", mealCategories: ["breakfast"], description: "Savory protein-rich gram-flour crepes with finely chopped onions and coriander.", isVegetarian: true, calories: 205, dietaryTags: ["Vegetarian", "High Protein", "Healthy"], ingredients: ["Besan (Gram Flour)", "Onion", "Coriander", "Cooking Oil"] },
  { id: "dish-baigan-masala", name: "Baigan Masala", category: "main", mealCategories: ["lunch"], description: "Tender brinjal cooked in spiced peanut-sesame-tomato masala.", isVegetarian: true, calories: 195, dietaryTags: ["Vegetarian"], ingredients: ["Brinjal (Baigan)", "Onion", "Tomato", "Peanuts"] },
  { id: "dish-boondi-raita", name: "Boondi Raita", category: "side", mealCategories: ["lunch"], description: "Chilled whipped yogurt mixed with crisp boondi and roasted cumin.", isVegetarian: true, calories: 115, dietaryTags: ["Vegetarian", "Probiotic", "Cooling"], ingredients: ["Milk", "Besan (Gram Flour)", "Cumin"] },
  { id: "dish-pasta", name: "Pasta", category: "snacks", mealCategories: ["snacks"], description: "Penne pasta tossed in tangy herb tomato sauce with sweet corn and veggies.", isVegetarian: true, calories: 270, dietaryTags: ["Vegetarian"], ingredients: ["Penne Pasta", "Tomato", "Capsicum", "Sweet Corn"] },
  { id: "dish-dhabha-paneer", name: "Dhabha Paneer", category: "main", mealCategories: ["dinner"], description: "Rustic dhaba-style paneer cubes in thick caramelized onion-tomato gravy.", isVegetarian: true, calories: 345, dietaryTags: ["Vegetarian", "High Protein"], ingredients: ["Fresh Paneer", "Onion", "Tomato", "Butter"] },

  // Sunday - 06 Dec 2026
  { id: "dish-masala-dosa", name: "Masala Dosa", category: "breakfast", mealCategories: ["breakfast"], description: "Crisp fermented rice-lentil crepe stuffed with spiced potato masala.", isVegetarian: true, calories: 300, dietaryTags: ["Vegetarian"], ingredients: ["Idli Rice", "Urad Dal", "Potato", "Onion"] },
  { id: "dish-coconut-chutney", name: "Coconut Chutney", category: "side", mealCategories: ["breakfast"], description: "Freshly ground coconut chutney tempered with curry leaves and mustard seeds.", isVegetarian: true, calories: 95, dietaryTags: ["Vegetarian", "Gluten Free"], ingredients: ["Coconut", "Mustard Seeds", "Green Chili"] },
  { id: "dish-aloo-methi", name: "Aloo Methi", category: "main", mealCategories: ["lunch"], description: "Diced potatoes stir-fried with aromatic fresh fenugreek leaves.", isVegetarian: true, calories: 185, dietaryTags: ["Vegetarian", "Healthy"], ingredients: ["Potato", "Fresh Fenugreek (Methi)", "Turmeric"] },
  { id: "dish-kadhi-pakoda", name: "Kadhi Pakoda", category: "main", mealCategories: ["lunch"], description: "Tangy spiced yogurt-besan curry with soft gram-flour pakodas.", isVegetarian: true, calories: 250, dietaryTags: ["Vegetarian"], ingredients: ["Milk", "Besan (Gram Flour)", "Onion", "Cumin"] },
  { id: "dish-rooafza", name: "Rooafza", category: "beverage", mealCategories: ["lunch"], description: "Chilled rose-flavored refreshing summer cooler.", isVegetarian: true, calories: 90, dietaryTags: ["Vegetarian", "Hydrating"], ingredients: ["Rooh Afza Syrup", "Lemon", "Sugar"] },
  { id: "dish-golgappe", name: "Golgappe", category: "snacks", mealCategories: ["snacks"], description: "Crisp hollow puris served with spiced potato-chickpea filling and tangy mint water.", isVegetarian: true, calories: 195, dietaryTags: ["Vegetarian"], ingredients: ["Semolina (Suji)", "Potato", "Mint", "Tamarind"] },
  { id: "dish-paav-bhaji", name: "Paav Bhaji", category: "main", mealCategories: ["dinner"], description: "Spiced mashed vegetable bhaji served with butter-toasted soft paav buns.", isVegetarian: true, calories: 365, dietaryTags: ["Vegetarian"], ingredients: ["Potato", "Tomato", "Green Peas", "Butter", "Paav Buns"] },
  { id: "dish-masala-rice", name: "Masala Rice", category: "rice", mealCategories: ["dinner"], description: "Aromatic spiced vegetable rice with whole garam masala.", isVegetarian: true, calories: 235, dietaryTags: ["Vegetarian", "Gluten Free"], ingredients: ["Basmati Rice", "Onion", "Tomato", "Spices"] },
  { id: "dish-moong-daal-halwa", name: "Moong Daal Halwa", category: "dessert", mealCategories: ["dinner"], description: "Rich traditional slow-cooked yellow moong lentil dessert with ghee.", isVegetarian: true, calories: 350, dietaryTags: ["Vegetarian", "Sweet"], ingredients: ["Moong Dal", "Ghee", "Sugar", "Milk"] },
  { id: "dish-chicken", name: "Chicken", category: "main", mealCategories: ["dinner"], description: "Homestyle bone-in chicken curry simmered with aromatic whole spices.", isVegetarian: false, calories: 360, dietaryTags: ["Non-Vegetarian", "High Protein"], ingredients: ["Chicken", "Onion", "Tomato", "Cooking Oil"] }
];

export interface WeeklyDaySchedule {
  date: string; // YYYY-MM-DD
  dayName: string;
  meals: Record<MealType, string[]>; // dish IDs
}

export const WEEKLY_MENU_SCHEDULE: WeeklyDaySchedule[] = [
  {
    date: "2026-11-30",
    dayName: "Monday",
    meals: {
      breakfast: ["dish-mix-veg-paratha", "dish-curd"],
      lunch: ["dish-malai-kofta", "dish-lobhia", "dish-daal", "dish-rice", "dish-nimbupaani"],
      snacks: ["dish-sweet-corn"],
      dinner: ["dish-idli", "dish-uttapam", "dish-sambhar", "dish-peanut-chutney", "dish-lemon-rice"]
    }
  },
  {
    date: "2026-12-01",
    dayName: "Tuesday",
    meals: {
      breakfast: ["dish-poha"],
      lunch: ["dish-rajma", "dish-aloo-gobhi", "dish-rasam", "dish-curd", "dish-rice"],
      snacks: ["dish-aloo-pyaz-sandwich"],
      dinner: ["dish-dum-aloo", "dish-kale-chane", "dish-daal", "dish-rice", "dish-suji-halwa"]
    }
  },
  {
    date: "2026-12-02",
    dayName: "Wednesday",
    meals: {
      breakfast: ["dish-daal-pakwaan"],
      lunch: ["dish-pindi-chole", "dish-moong-green-soya", "dish-puri", "dish-rice", "dish-daal", "dish-rice-kheer"],
      snacks: ["dish-sev-mumra"],
      dinner: ["dish-paneer-toofani", "dish-daal-makhni", "dish-jeera-rice", "dish-egg-curry"]
    }
  },
  {
    date: "2026-12-03",
    dayName: "Thursday",
    meals: {
      breakfast: ["dish-methi-thepla", "dish-lehsun-chutney"],
      lunch: ["dish-cabbage-matar", "dish-moong-masala", "dish-daal", "dish-rice", "dish-buttermilk"],
      snacks: ["dish-mix-pakoda"],
      dinner: ["dish-makki-roti", "dish-sarso-saag", "dish-daal-tadka", "dish-coriander-tadka-rice"]
    }
  },
  {
    date: "2026-12-04",
    dayName: "Friday",
    meals: {
      breakfast: ["dish-upma"],
      lunch: ["dish-daal-palak", "dish-mix-veg", "dish-rice", "dish-buttermilk"],
      snacks: ["dish-khaman", "dish-green-chutney"],
      dinner: ["dish-lauki-tamatar", "dish-white-matar-masala", "dish-daal", "dish-rice", "dish-boondi"]
    }
  },
  {
    date: "2026-12-05",
    dayName: "Saturday",
    meals: {
      breakfast: ["dish-besan-chilla"],
      lunch: ["dish-baigan-masala", "dish-daal", "dish-rice", "dish-boondi-raita"],
      snacks: ["dish-pasta"],
      dinner: ["dish-dhabha-paneer", "dish-daal-makhni", "dish-rice"]
    }
  },
  {
    date: "2026-12-06",
    dayName: "Sunday",
    meals: {
      breakfast: ["dish-masala-dosa", "dish-sambhar", "dish-coconut-chutney"],
      lunch: ["dish-aloo-methi", "dish-kadhi-pakoda", "dish-rice", "dish-rooafza"],
      snacks: ["dish-golgappe"],
      dinner: ["dish-paav-bhaji", "dish-masala-rice", "dish-curd", "dish-moong-daal-halwa", "dish-chicken"]
    }
  }
];
