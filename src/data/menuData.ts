// ============================================================
// YummyGo Sample Data File
// Contains categories, menu items (in Indian Rupees),
// demo special offers, educational food facts, and sample news.
// All prices, offers, and articles are sample data for demo use.
// ============================================================

export type CategoryId =
  | 'all'
  | 'pizza'
  | 'burgers'
  | 'biryani'
  | 'south-indian'
  | 'chinese'
  | 'desserts'
  | 'ice-cream'
  | 'beverages';

export type VisualKey =
  | 'hero'
  | 'pizza'
  | 'burger'
  | 'biryani'
  | 'dosa'
  | 'chinese'
  | 'desserts'
  | 'ice-cream'
  | 'beverages'
  | 'news-fermentation'
  | 'news-spices'
  | 'news-rainbow';

export interface CategoryInfo {
  id: Exclude<CategoryId, 'all'>;
  name: string;
  shortLabel: string;
  tagline: string;
  visual: VisualKey;
  accentBg: string;
  accentText: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  description: string;
  price: number; // Price in Indian Rupees (₹)
  rating: number; // Sample rating out of 5
  dietary: 'Veg' | 'Non-Veg';
  popular?: boolean;
  visual: VisualKey;
  /** Subtle CSS filter/crop variation so reused photos feel distinct */
  imgClass?: string;
}

export interface SpecialOffer {
  id: string;
  title: string;
  subtitle: string;
  highlight: string;
  code: string;
  targetCategory: Exclude<CategoryId, 'all'>;
  gradientClass: string;
  discountType: 'percent-category' | 'flat-category' | 'bogo-note';
  discountValue: number;
}

export interface FoodFact {
  id: number;
  title: string;
  fact: string;
  topic: string;
  iconName: 'flame' | 'sun' | 'leaf' | 'sparkles' | 'globe' | 'coffee' | 'heart' | 'star';
  tintClass: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  dateLabel: string;
  summary: string;
  visual: VisualKey;
  paragraphs: string[];
  takeaway: string;
}

// Generated high-resolution food photography paths stored in src/assets/images
export const FOOD_PHOTOS: Partial<Record<VisualKey, string>> = {
  hero: '/src/assets/images/hero_feast_combo_1798634407884.jpg',
  pizza: '/src/assets/images/food_pizza_margherita_1798634407833.jpg',
  burger: '/src/assets/images/food_burger_gourmet_1798634408057.jpg',
  biryani: '/src/assets/images/food_biryani_hyderabadi_1798634409165.jpg',
  dosa: '/src/assets/images/food_south_indian_dosa_1798634408245.jpg',
  desserts: '/src/assets/images/food_desserts_icecream_1798634409311.jpg',
  'ice-cream': '/src/assets/images/food_desserts_icecream_1798634409311.jpg',
};

// 1. All 8 requested food categories
export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'pizza',
    name: 'Pizza',
    shortLabel: 'Pizza',
    tagline: 'Cheesy wood-fired slices',
    visual: 'pizza',
    accentBg: 'bg-orange-50',
    accentText: 'text-orange-700',
  },
  {
    id: 'burgers',
    name: 'Burgers',
    shortLabel: 'Burgers',
    tagline: 'Crispy patties & fries',
    visual: 'burger',
    accentBg: 'bg-red-50',
    accentText: 'text-red-700',
  },
  {
    id: 'biryani',
    name: 'Biryani',
    shortLabel: 'Biryani',
    tagline: 'Fragrant spiced rice',
    visual: 'biryani',
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-800',
  },
  {
    id: 'south-indian',
    name: 'South Indian Food',
    shortLabel: 'South Indian',
    tagline: 'Crispy dosas & soft idlis',
    visual: 'dosa',
    accentBg: 'bg-yellow-50',
    accentText: 'text-amber-800',
  },
  {
    id: 'chinese',
    name: 'Chinese Food',
    shortLabel: 'Chinese',
    tagline: 'Wok-tossed noodles & bowls',
    visual: 'chinese',
    accentBg: 'bg-orange-50',
    accentText: 'text-orange-800',
  },
  {
    id: 'desserts',
    name: 'Desserts',
    shortLabel: 'Desserts',
    tagline: 'Warm brownies & sweets',
    visual: 'desserts',
    accentBg: 'bg-rose-50',
    accentText: 'text-rose-700',
  },
  {
    id: 'ice-cream',
    name: 'Ice Cream',
    shortLabel: 'Ice Cream',
    tagline: 'Chilled fruity scoops',
    visual: 'ice-cream',
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-700',
  },
  {
    id: 'beverages',
    name: 'Beverages',
    shortLabel: 'Beverages',
    tagline: 'Cool shakes & mocktails',
    visual: 'beverages',
    accentBg: 'bg-yellow-50',
    accentText: 'text-orange-700',
  },
];

// 2. Sample Food Menu (20 items across all 8 categories)
export const MENU_ITEMS: MenuItem[] = [
  // Pizza
  {
    id: 'pizza-1',
    name: 'Garden Corn Margherita',
    category: 'pizza',
    categoryLabel: 'Pizza',
    description: 'Bubbling mozzarella, sweet corn, cherry tomatoes, bell peppers, and fresh basil.',
    price: 249,
    rating: 4.8,
    dietary: 'Veg',
    popular: true,
    visual: 'pizza',
  },
  {
    id: 'pizza-2',
    name: 'Paneer Tikka Crunch Pizza',
    category: 'pizza',
    categoryLabel: 'Pizza',
    description: 'Spiced cottage cheese cubes, crunchy capsicum, red onion, and tangy tomato sauce.',
    price: 299,
    rating: 4.7,
    dietary: 'Veg',
    visual: 'pizza',
    imgClass: 'scale-105 object-left',
  },
  {
    id: 'pizza-3',
    name: 'Classic Cheese Burst Pizza',
    category: 'pizza',
    categoryLabel: 'Pizza',
    description: 'Double-layered melted cheddar and mozzarella on a crisp golden hand-tossed base.',
    price: 279,
    rating: 4.6,
    dietary: 'Veg',
    visual: 'pizza',
    imgClass: 'scale-110 object-center',
  },

  // Burgers
  {
    id: 'burger-1',
    name: 'Crispy Cheese Veggie Burger',
    category: 'burgers',
    categoryLabel: 'Burgers',
    description: 'Golden crunchy patty, melted cheddar, crisp lettuce, tomato, and house tangy sauce.',
    price: 169,
    rating: 4.8,
    dietary: 'Veg',
    popular: true,
    visual: 'burger',
  },
  {
    id: 'burger-2',
    name: 'Double Paneer Crunch Burger',
    category: 'burgers',
    categoryLabel: 'Burgers',
    description: 'Stacked spiced paneer fillet with smoky cheese dip and a side of salted fries.',
    price: 199,
    rating: 4.6,
    dietary: 'Veg',
    visual: 'burger',
    imgClass: 'scale-105 object-left',
  },
  {
    id: 'burger-3',
    name: 'Classic Aloo Tikki Burger',
    category: 'burgers',
    categoryLabel: 'Burgers',
    description: 'Warm toasted sesame bun stuffed with crispy herb potato patty and cool mint mayo.',
    price: 119,
    rating: 4.5,
    dietary: 'Veg',
    visual: 'burger',
    imgClass: 'scale-110 object-right',
  },

  // Biryani
  {
    id: 'biryani-1',
    name: 'Hyderabadi Dum Biryani',
    category: 'biryani',
    categoryLabel: 'Biryani',
    description: 'Fragrant saffron basmati rice slow-cooked in a clay handi with spices and cool raita.',
    price: 269,
    rating: 4.9,
    dietary: 'Non-Veg',
    popular: true,
    visual: 'biryani',
  },
  {
    id: 'biryani-2',
    name: 'Royal Veg Handi Biryani',
    category: 'biryani',
    categoryLabel: 'Biryani',
    description: 'Long-grain rice layered with fresh vegetables, golden onions, mint, and roasted cashews.',
    price: 219,
    rating: 4.7,
    dietary: 'Veg',
    visual: 'biryani',
    imgClass: 'scale-105 object-center',
  },
  {
    id: 'biryani-3',
    name: 'Paneer Tikka Biryani Bowl',
    category: 'biryani',
    categoryLabel: 'Biryani',
    description: 'Char-grilled paneer chunks folded into aromatic masala rice with lemon and raita.',
    price: 249,
    rating: 4.6,
    dietary: 'Veg',
    visual: 'biryani',
    imgClass: 'scale-110 object-top',
  },

  // South Indian Food
  {
    id: 'south-1',
    name: 'Golden Masala Dosa Combo',
    category: 'south-indian',
    categoryLabel: 'South Indian',
    description: 'Crisp rice crepe with spiced potato filling, soft idlis, coconut chutney, and hot sambar.',
    price: 159,
    rating: 4.9,
    dietary: 'Veg',
    popular: true,
    visual: 'dosa',
  },
  {
    id: 'south-2',
    name: 'Steamed Idli Sambar Plate',
    category: 'south-indian',
    categoryLabel: 'South Indian',
    description: 'Fluffy fermented rice cakes topped with mild podi spice and served with two chutneys.',
    price: 99,
    rating: 4.7,
    dietary: 'Veg',
    visual: 'dosa',
    imgClass: 'scale-110 object-bottom',
  },
  {
    id: 'south-3',
    name: 'Ghee Roast Paper Dosa',
    category: 'south-indian',
    categoryLabel: 'South Indian',
    description: 'Extra-thin butter-crisp dosa accompanied by tangy tomato chutney and vegetable sambar.',
    price: 139,
    rating: 4.6,
    dietary: 'Veg',
    visual: 'dosa',
    imgClass: 'scale-105 object-left',
  },

  // Chinese Food
  {
    id: 'chinese-1',
    name: 'Veg Hakka Noodles',
    category: 'chinese',
    categoryLabel: 'Chinese',
    description: 'Smoky stir-fried noodles tossed with crunchy cabbage, carrots, capsicum, and soy glaze.',
    price: 179,
    rating: 4.6,
    dietary: 'Veg',
    visual: 'chinese',
  },
  {
    id: 'chinese-2',
    name: 'Crispy Veg Manchurian',
    category: 'chinese',
    categoryLabel: 'Chinese',
    description: 'Golden vegetable dumplings simmered in a mildly spiced garlic and spring onion sauce.',
    price: 189,
    rating: 4.7,
    dietary: 'Veg',
    visual: 'chinese',
  },

  // Desserts
  {
    id: 'dessert-1',
    name: 'Warm Caramel Fudge Brownie',
    category: 'desserts',
    categoryLabel: 'Desserts',
    description: 'Rich gooey chocolate brownie drizzled with golden caramel and fresh raspberries.',
    price: 149,
    rating: 4.9,
    dietary: 'Veg',
    visual: 'desserts',
    imgClass: 'scale-110 object-left-bottom',
  },
  {
    id: 'dessert-2',
    name: 'Berry Bliss Waffle Platter',
    category: 'desserts',
    categoryLabel: 'Desserts',
    description: 'Crisp sweet waffle basket paired with chocolate drizzle, mint leaves, and fresh fruit.',
    price: 179,
    rating: 4.7,
    dietary: 'Veg',
    visual: 'desserts',
  },

  // Ice Cream
  {
    id: 'ice-1',
    name: 'Mango & Strawberry Duo',
    category: 'ice-cream',
    categoryLabel: 'Ice Cream',
    description: 'Two creamy scoops of Alphonso mango and strawberry served inside crunchy waffle bowls.',
    price: 129,
    rating: 4.8,
    dietary: 'Veg',
    visual: 'ice-cream',
    imgClass: 'scale-125 object-right',
  },
  {
    id: 'ice-2',
    name: 'Royal Kulfi Waffle Cup',
    category: 'ice-cream',
    categoryLabel: 'Ice Cream',
    description: 'Chilled golden caramel swirl scoop topped with sweet berries and crisp wafer.',
    price: 119,
    rating: 4.6,
    dietary: 'Veg',
    visual: 'ice-cream',
    imgClass: 'scale-115 object-right-top',
  },

  // Beverages
  {
    id: 'bev-1',
    name: 'Alphonso Mango Lassi',
    category: 'beverages',
    categoryLabel: 'Beverages',
    description: 'Chilled creamy yogurt smoothie blended with ripe sweet mangoes and a hint of cardamom.',
    price: 99,
    rating: 4.8,
    dietary: 'Veg',
    visual: 'beverages',
  },
  {
    id: 'bev-2',
    name: 'Citrus Mint Cooler',
    category: 'beverages',
    categoryLabel: 'Beverages',
    description: 'Sparkling orange and lemon mocktail poured over crushed ice with fresh garden mint.',
    price: 89,
    rating: 4.6,
    dietary: 'Veg',
    visual: 'beverages',
  },
];

// 3. Today's Special Offers (clearly marked as demo offers)
export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'offer-pizza',
    title: '20% OFF on Pizza',
    subtitle: 'Enjoy cheesy savings on every pizza order in this demo cart.',
    highlight: 'Flat 20% Off',
    code: 'PIZZA20',
    targetCategory: 'pizza',
    gradientClass: 'from-orange-500 to-red-500',
    discountType: 'percent-category',
    discountValue: 20,
  },
  {
    id: 'offer-burger',
    title: 'Buy 1 Get 1 Free',
    subtitle: 'Sample combo offer on selected crispy burgers during the exhibition.',
    highlight: 'Burger Duo',
    code: 'BURGERBOGO',
    targetCategory: 'burgers',
    gradientClass: 'from-red-500 to-amber-500',
    discountType: 'bogo-note',
    discountValue: 0,
  },
  {
    id: 'offer-biryani',
    title: 'Special Biryani Combo',
    subtitle: 'Save ₹50 on your aromatic handi biryani order with demo code.',
    highlight: 'Save ₹50',
    code: 'BIRYANI50',
    targetCategory: 'biryani',
    gradientClass: 'from-amber-500 to-orange-600',
    discountType: 'flat-category',
    discountValue: 50,
  },
  {
    id: 'offer-dessert',
    title: 'Sweet Dessert Discount',
    subtitle: 'Treat yourself with 15% OFF on brownies and waffle desserts.',
    highlight: '15% Off',
    code: 'SWEET15',
    targetCategory: 'desserts',
    gradientClass: 'from-rose-500 to-orange-500',
    discountType: 'percent-category',
    discountValue: 15,
  },
];

// 4. Did You Know? Educational Food Facts (12 facts)
export const FOOD_FACTS: FoodFact[] = [
  {
    id: 1,
    title: 'The Birthplace of Pizza',
    fact: 'Modern pizza became popular in Naples, Italy in the 18th century, where flatbread topped with tomato, mozzarella, and basil became a local favourite.',
    topic: 'Food History',
    iconName: 'globe',
    tintClass: 'bg-orange-50 text-orange-700',
  },
  {
    id: 2,
    title: 'Honey Never Spoils Easily',
    fact: 'Honey is known for its remarkably long shelf life because it has very low moisture and natural acidity that keeps most bacteria away.',
    topic: 'Food Science',
    iconName: 'sun',
    tintClass: 'bg-amber-50 text-amber-800',
  },
  {
    id: 3,
    title: 'Rainbow Carrots',
    fact: 'Carrots naturally come in many colours including purple, yellow, red, and white—not just orange! Different colours contain different plant nutrients.',
    topic: 'Nutrition',
    iconName: 'leaf',
    tintClass: 'bg-yellow-50 text-amber-800',
  },
  {
    id: 4,
    title: 'Spice Symphony in Biryani',
    fact: 'Traditional biryani is layered with aromatic spices like cardamom, cinnamon, saffron, cloves, and mint leaves steamed gently with fluffy basmati rice.',
    topic: 'Indian Cuisine',
    iconName: 'flame',
    tintClass: 'bg-red-50 text-red-700',
  },
  {
    id: 5,
    title: 'Why Idli & Dosa Are So Fluffy',
    fact: 'Overnight natural fermentation creates tiny air bubbles in rice and lentil batter, making idlis soft and dosas wonderfully crisp and easy to digest.',
    topic: 'Kitchen Science',
    iconName: 'sparkles',
    tintClass: 'bg-orange-50 text-orange-700',
  },
  {
    id: 6,
    title: 'Tomatoes Are Actually Fruits',
    fact: 'In botany, a tomato is classified as a fruit because it grows from a flower and holds seeds inside—even though chefs treat it like a vegetable.',
    topic: 'Botany',
    iconName: 'heart',
    tintClass: 'bg-rose-50 text-rose-700',
  },
  {
    id: 7,
    title: 'Saffron: The Golden Spice',
    fact: 'Saffron comes from delicate purple crocus flowers, and each flower produces only three bright red threads that give biryani its golden colour and aroma.',
    topic: 'Spices',
    iconName: 'star',
    tintClass: 'bg-amber-50 text-amber-800',
  },
  {
    id: 8,
    title: 'Cool History of Ice Cream',
    fact: 'Early versions of chilled desserts were enjoyed centuries ago by mixing mountain snow with honey, milk, and fresh fruit juices.',
    topic: 'Food History',
    iconName: 'coffee',
    tintClass: 'bg-yellow-50 text-amber-800',
  },
  {
    id: 9,
    title: 'Potatoes in Outer Space',
    fact: 'In 1995, potatoes became the first vegetable grown in space aboard a space shuttle as scientists studied farming for future astronauts.',
    topic: 'Space & Food',
    iconName: 'globe',
    tintClass: 'bg-orange-50 text-orange-800',
  },
  {
    id: 10,
    title: 'Peanuts Aren’t True Nuts',
    fact: 'Even though "nut" is in the name, peanuts grow underground as pods and belong to the legume family alongside beans, peas, and lentils.',
    topic: 'Nature',
    iconName: 'leaf',
    tintClass: 'bg-amber-50 text-amber-800',
  },
  {
    id: 11,
    title: 'Crunchy Carrots & Eyesight',
    fact: 'Orange carrots are packed with beta-carotene, which your body turns into vitamin A—a nutrient that helps keep your eyes healthy.',
    topic: 'Nutrition',
    iconName: 'heart',
    tintClass: 'bg-orange-50 text-orange-700',
  },
  {
    id: 12,
    title: 'Wok Cooking Keeps It Crisp',
    fact: 'Stir-frying noodles and vegetables quickly on high heat inside a wide wok locks in vibrant colour, fresh crunch, and smoky flavour.',
    topic: 'Cooking Tips',
    iconName: 'flame',
    tintClass: 'bg-red-50 text-red-700',
  },
];

// 5. Latest Food News (sample educational articles)
export const FOOD_NEWS: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'The Science Behind Crispy Dosas & Fluffy Idlis',
    category: 'Food Science',
    readTime: '3 min read',
    dateLabel: 'Sample Article',
    summary: 'How natural fermentation turns simple soaked rice and dal into South India’s favourite breakfast dishes.',
    visual: 'news-fermentation',
    paragraphs: [
      'When soaked rice and urad dal are ground together into a smooth batter and rested overnight, friendly natural microorganisms get to work. They release tiny bubbles of carbon dioxide gas that lift the batter gently.',
      'This natural process, called fermentation, does two amazing things at once: it makes steamed idlis light and spongy, and helps spread-out dosas toast to a crisp golden brown on a hot griddle.',
      'Fermented foods also break down complex starches slightly, making them gentle on digestion and adding a pleasant tangy aroma without needing artificial baking powders.',
    ],
    takeaway: 'Simple everyday science in the kitchen helps create tastier and healthier meals.',
  },
  {
    id: 'news-2',
    title: 'A Journey Through India’s Favourite Aromatic Spices',
    category: 'Culinary Heritage',
    readTime: '4 min read',
    dateLabel: 'Sample Article',
    summary: 'Meet cardamom, saffron, cinnamon, and turmeric—the colourful spices that make biryani unforgettable.',
    visual: 'news-spices',
    paragraphs: [
      'Indian cooking is famous around the world for layering whole and ground spices carefully. Instead of adding everything at once, cooks toast whole spices like cardamom, bay leaf, and cloves to release their fragrant essential oils.',
      'Saffron threads soaked in warm milk paint individual grains of basmati rice sunny yellow, while fresh mint leaves and caramelized onions balance the warmth with sweet and cooling notes.',
      'Exploring spices teaches us geography too—cardamom loves misty southern hills, saffron blooms in cool valleys, and chillies thrive under bright warm sun.',
    ],
    takeaway: 'Just a pinch of whole spices can turn plain rice into a celebratory dish.',
  },
  {
    id: 'news-3',
    title: 'Eat the Rainbow: Why Colourful Plates Matter',
    category: 'Healthy Habits',
    readTime: '2 min read',
    dateLabel: 'Sample Article',
    summary: 'Adding red tomatoes, orange carrots, yellow corn, and green herbs makes every meal brighter and balanced.',
    visual: 'news-rainbow',
    paragraphs: [
      'Nutritionists often recommend filling your plate with fruits and vegetables of different natural colours. Each colour family brings its own helpful vitamins, minerals, and antioxidants.',
      'Red tomatoes and bell peppers support energy, orange carrots and mangoes help protect eyesight, yellow sweet corn brings fibre, and leafy green herbs like mint and basil add freshness.',
      'Even comfort foods like pizza, burgers, or noodles become much more exciting and nourishing when topped with colourful fresh veggies.',
    ],
    takeaway: 'More natural colours on your plate usually mean a wider mix of nutrients.',
  },
];
