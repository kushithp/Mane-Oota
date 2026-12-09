export const MENU={
 "Breakfast":["Vegetable Palav","Parota","Pundi (Steamed Rice Dumplings)","Semige (Rice Noodles)","Kalthappa","Mangalorean Sweet Buns","Neer Dosa","Banana Podi","Sambar"],
 "Lunch: Mane Oota Meals":["Traditional Rice Meal","Ganji Oota","Veg Meals","Fish Meals","Chicken Meals"],
 "Mangalorean Specials":["Chicken Biryani","Chicken Pulimunchi","Fish Curry","Fish Fry","Tawa Fish Fry","Chicken Kabab","Egg Omelette"],
 "Hot Beverages":["Tea","Filter Coffee","Horlicks"],
 "Cold Beverages":["Fresh Lime Soda","Pista Milk","Mineral Water","Soft Drinks"],
 "Chef's Specials":["Neer Dosa + Chicken Pulimunchi","Pundi + Chicken Pulimunchi","Kalthappa + Fish Curry","Fish Meals"],
 "Optional Add-ons":["Chicken Pulimunchi","Egg Curry"]}
// PRICES: add as 'Item name':'₹80'. Names must match MENU exactly.
export const PRICES={
  // Breakfast
  "Vegetable Palav": "₹40",
  "Parota": "₹40",
  "Pundi (Steamed Rice Dumplings)": "₹40",
  "Semige (Rice Noodles)": "₹40",
  "Kalthappa": "₹40",
  "Mangalorean Sweet Buns": "₹20",
  "Neer Dosa": "₹40",
  "Banana Podi": "₹15",
  "Sambar": "₹20",

  // Lunch: Mane Oota Meals
  "Traditional Rice Meal": "₹50",
  "Ganji Oota": "₹50",
  "Veg Meals": "₹50",
  "Fish Meals": "₹50",
  "Chicken Meals": "₹50",

  // Mangalorean Specials
  "Chicken Biryani": "₹170",
  "Chicken Pulimunchi": "₹70",
  "Fish Curry": "₹30",
  "Fish Fry": "₹30 onwards",
  "Tawa Fish Fry": "₹50 onwards",
  "Chicken Kabab": "₹20 per piece",
  "Egg Omelette": "₹20",

  // Hot Beverages
  "Tea": "₹20",
  "Filter Coffee": "₹20",
  "Horlicks": "₹20",

  // Cold Beverages
  "Fresh Lime Soda": "₹20",
  "Pista Milk": "₹20",
  "Mineral Water": "₹20",
  "Soft Drinks": "₹20",

  // Chef's Specials
  "Neer Dosa + Chicken Pulimunchi": "₹90",
  "Pundi + Chicken Pulimunchi": "₹90",
  "Kalthappa + Fish Curry": "₹50",

  // Optional Add-ons
  "Egg Curry": "₹40",
}
// PHOTOS: category preview photos in public/images
export const PHOTOS={
 "Breakfast":"/images/neer-dosa.jpg",
 "Lunch: Mane Oota Meals":"/images/traditional-rice-meal.jpg",
 "Mangalorean Specials":"/images/chicken-pulimunchi.jpg",
 "Hot Beverages":"/images/filter-coffee.jpg",
 "Cold Beverages":"/images/fresh-lime-soda.jpg",
 "Chef's Specials":"/images/neer-dosa-chicken-pulimunchi.jpg",
 "Optional Add-ons":"/images/egg-curry.jpg"
}
export const DISH_PHOTOS={
 "Vegetable Palav":"/images/vegetable-palav.jpg",
 "Parota":"/images/parota.jpg",
 "Pundi (Steamed Rice Dumplings)":"/images/pundi.jpg",
 "Semige (Rice Noodles)":"/images/semige.jpg",
 "Kalthappa":"/images/kalthappa.jpg",
 "Mangalorean Sweet Buns":"/images/sweet-buns.jpg",
 "Neer Dosa":"/images/neer-dosa.jpg",
 "Banana Podi":"/images/banana-podi.jpg",
 "Sambar":"/images/sambar.jpg",
 "Traditional Rice Meal":"/images/traditional-rice-meal.jpg",
 "Ganji Oota":"/images/ganji-oota.jpg",
 "Veg Meals":"/images/veg-meals.jpg",
 "Fish Meals":"/images/fish-meals.jpg",
 "Chicken Meals":"/images/chicken-meals.jpg",
 "Chicken Biryani":"/images/chicken-biryani.jpg",
 "Chicken Pulimunchi":"/images/chicken-pulimunchi.jpg",
 "Fish Curry":"/images/fish-curry.jpg",
 "Fish Fry":"/images/fish-fry.jpg",
 "Tawa Fish Fry":"/images/tawa-fish-fry.jpg",
 "Chicken Kabab":"/images/chicken-kabab.jpg",
 "Egg Omelette":"/images/egg-omelette.jpg",
 "Tea":"/images/tea.jpg",
 "Filter Coffee":"/images/filter-coffee.jpg",
 "Horlicks":"/images/horlicks.jpg",
 "Fresh Lime Soda":"/images/fresh-lime-soda.jpg",
 "Pista Milk":"/images/pista-milk.jpg",
 "Mineral Water":"/images/mineral-water.jpg",
 "Soft Drinks":"/images/soft-drinks.jpg",
 "Neer Dosa + Chicken Pulimunchi":"/images/neer-dosa-chicken-pulimunchi.jpg",
 "Pundi + Chicken Pulimunchi":"/images/pundi-chicken-pulimunchi.jpg",
 "Kalthappa + Fish Curry":"/images/kalthappa-fish-curry.jpg",
 "Egg Curry":"/images/egg-curry.jpg"
}
export const CHEF_PHOTOS={
 "Neer Dosa + Chicken Pulimunchi":"/images/neer-dosa-chicken-pulimunchi.jpg",
 "Pundi + Chicken Pulimunchi":"/images/pundi-chicken-pulimunchi.jpg",
 "Kalthappa + Fish Curry":"/images/kalthappa-fish-curry.jpg",
 "Fish Meals":"/images/chef-fish-meals.jpg"
}
export const COL={"Breakfast":"#e8dcc0","Lunch: Mane Oota Meals":"#fbf6ea","Mangalorean Specials":"#b3441d","Hot Beverages":"#8a5a34","Cold Beverages":"#f4f0e0","Chef's Specials":"#d9763a","Optional Add-ons":"#6b7a2c"}
export const GALLERY=[
 {label:"Traditional Mangalorean Meals",color:"#fbf6ea",photo:"/images/traditional-rice-meal.jpg"},
 {label:"Neer Dosa & Pundi",color:"#e8dcc0",photo:"/images/neer-dosa.jpg"},
 {label:"Chicken Pulimunchi",color:"#b3441d",photo:"/images/chicken-pulimunchi.jpg"},
 {label:"Authentic Coastal Fish Dishes",color:"#d9763a",photo:"/images/fish-fry.jpg"},
 {label:"Traditional Breakfast Dishes",color:"#e8dcc0",photo:"/images/sweet-buns.jpg"},
 {label:"Special Food Combinations",color:"#8a5a34",photo:"/images/neer-dosa-chicken-pulimunchi.jpg"}
]
