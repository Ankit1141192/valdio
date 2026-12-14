const categories = [
  {
    key: "electronics",
    name: "Electronics",
    image: "https://m.media-amazon.com/images/I/61qPfqflVWL._SL1200_.jpg",
    aliases: [
      "electronics",
      "electronics-accessories",
      "smartphones",
      "mobiles",
      "mobile accessories",
      "smart-watches",
      "electrical",
      "portable fans & cooling devices",
    ],
  },
  {
    key: "home-kitchen",
    name: "Home & Kitchen",
    image: "https://m.media-amazon.com/images/I/61a-4xTRTxL._SL1080_.jpg",
    aliases: [
      "home & kitchen",
      "home_kitchen",
      "kitchen-dining",
      "kitchen",
      "kitchen & baking",
      "kitchen appliances",
      "home_appliances",
      "home appliances",
      "home-kitchen-water-bottles",
      "water bottles",
    ],
  },
  {
    key: "home-decor",
    name: "Home Decor",
    image: "https://m.media-amazon.com/images/I/61xO0lWxdOL._SX425_.jpg",
    aliases: [
      "home decor",
      "home-decor",
      "home & decor",
      "festival decoration",
      "lighting",
    ],
  },
  {
    key: "home-cleaning",
    name: "Home Care & Improvement",
    image: "https://m.media-amazon.com/images/I/71JD4mzz4XL._SL1500_.jpg",
    aliases: [
      "home-cleaning",
      "home & cleaning",
      "home care",
      "home-care",
      "household",
      "home improvement",
      "home-improvement",
      "home-furniture",
      "furniture",
    ],
  },
  {
    key: "home-garden",
    name: "Home & Garden",
    image: "https://m.media-amazon.com/images/I/518eaTa9hmL._SX679_.jpg",
    aliases: ["home-garden", "home & garden", "garden & outdoors"],
  },
  {
    key: "fashion",
    name: "Fashion & Apparel",
    image: "https://m.media-amazon.com/images/I/51OtG0Rir1L.jpg",
    aliases: [
      "fashion",
      "apparel",
      "apparel-accessories",
      "fashion-accessories",
      "clothing",
      "clothing & accessories",
      "bags, wallets & luggage",
      "men",
      "women",
      "accessories",
    ],
  },
  {
    key: "footwear",
    name: "Footwear",
    image: "https://m.media-amazon.com/images/I/61DgMPH34bL._SY695_.jpg",
    aliases: ["footwear", "men's footwear"],
  },
  {
    key: "jewellery",
    name: "Jewellery",
    image: "https://m.media-amazon.com/images/I/71zuVzAzUiL._SY535_.jpg",
    aliases: ["jewellery"],
  },
  {
    key: "beauty",
    name: "Beauty & Personal Care",
    image: "https://m.media-amazon.com/images/I/61fqwozv1BL._SL1500_.jpg",
    aliases: [
      "beauty-personal-care",
      "beauty & personal care",
      "beauty and personal care",
      "beauty & care",
      "beauty",
      "beauty-makeup",
      "beauty & makeup",
      "makeup",
      "personal care",
      "health_personalcare",
      "essential oils & aromatherapy",
    ],
  },
  {
    key: "health",
    name: "Health & Medicine",
    image: "https://m.media-amazon.com/images/I/613bD60hxUL._SL1500_.jpg",
    aliases: [
      "health",
      "healthcare",
      "health-supplements",
      "health supplements",
      "health_nutrition",
      "health & nutrition",
      "health & personal care",
      "medicine",
    ],
  },
  {
    key: "grocery",
    name: "Grocery & Gourmet",
    image: "https://m.media-amazon.com/images/I/41z+jBhbVVS.jpg",
    aliases: [
      "grocery",
      "grocery-gourmet-food",
      "grocery_food",
      "grocery & food",
      "grocery-chocolates",
      "chocolates",
      "food & beverages",
      "food",
    ],
  },
  {
    key: "baby",
    name: "Baby Care",
    image: "https://m.media-amazon.com/images/I/718yOSbi0QL._SL1500_.jpg",
    aliases: ["baby-care", "baby care", "baby-products", "baby products"],
  },
  {
    key: "toys",
    name: "Toys & Games",
    image: "https://m.media-amazon.com/images/I/61-rv4FJ3AL._SL1500_.jpg",
    aliases: [
      "toys",
      "toys & games",
      "toys and games",
      "sports-badminton",
      "badminton",
      "kids",
    ],
  },
  {
    key: "gifts",
    name: "Gifts & Festive",
    image: "https://m.media-amazon.com/images/I/71nZ83tkTOL._SX522_.jpg",
    aliases: [
      "gifts & festive",
      "gifts",
      "rakhi",
      "gifts-stationery",
      "stationery-gifts",
      "stationery gifts",
    ],
  },
  {
    key: "office",
    name: "Office & Business",
    image: "https://m.media-amazon.com/images/I/719gxnixAXL._SL1500_.jpg",
    aliases: [
      "office-stationery",
      "office stationery",
      "office supplies",
      "office & stationery",
      "office products",
      "business supplies",
      "packaging",
      "packaging-supplies",
      "industrial",
    ],
  },
  {
    key: "diy-crafts",
    name: "DIY & Crafts",
    image: "https://m.media-amazon.com/images/I/713PCO4NUsL._SL1500_.jpg",
    aliases: [
      "diy_crafts",
      "diy & crafts",
      "crafts",
      "candle-making",
      "arts, crafts & sewing",
    ],
  },
  {
    key: "books",
    name: "Books",
    image: "https://m.media-amazon.com/images/I/61ewHYfGFsL._SL1000_.jpg",
    aliases: ["books", "books-technology", "tech books"],
  },
  {
    key: "automotive",
    name: "Automotive",
    image: "https://m.media-amazon.com/images/I/71dOGpZ9i0L._SL1500_.jpg",
    aliases: ["automotive"],
  },
];

const normalizeToken = (value) =>
  String(value || "")
    .trim()
    .toLowerCase();

const ALIAS_TO_KEY = new Map();
const KEY_TO_CATEGORY = new Map();

for (const cat of categories) {
  const canonicalKey = normalizeToken(cat.key);
  KEY_TO_CATEGORY.set(canonicalKey, cat);
  ALIAS_TO_KEY.set(canonicalKey, canonicalKey);
  ALIAS_TO_KEY.set(normalizeToken(cat.name), canonicalKey);
  for (const alias of cat.aliases || []) {
    ALIAS_TO_KEY.set(normalizeToken(alias), canonicalKey);
  }
}

export function resolveCategoryKey(rawCategory) {
  const token = normalizeToken(rawCategory);
  if (!token) return "";
  return ALIAS_TO_KEY.get(token) || token;
}

export function matchesCategory(productCategory, filterCategory) {
  if (!filterCategory) return true;
  return resolveCategoryKey(productCategory) === resolveCategoryKey(filterCategory);
}

export function getCategoryName(rawCategory) {
  const key = resolveCategoryKey(rawCategory);
  return KEY_TO_CATEGORY.get(key)?.name || rawCategory || "";
}

export default categories;
