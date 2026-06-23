const fs = require('fs');

const data = {
  categories: [
    'Shawarma',
    'Thick Shakes',
    'Choco Cream Shakes',
    'Nutella Special',
    'Fruits Special',
    'Burgers',
    'Sandwiches',
    'Quick Bites',
    'Momos',
    'Mojitos',
    'Maggi',
    'Combo Offers'
  ],
  menuItems: [],
  combos: [],
  reviews: [
    { id: 'r1', customerName: 'Rahul Sharma', rating: 5, text: "Best shawarma I've had in the city. The garlic sauce is incredibly authentic!" },
    { id: 'r2', customerName: 'Priya Desai', rating: 4, text: 'Loved the thick shakes and the burgers were fresh and juicy. Fast delivery.' },
    { id: 'r3', customerName: 'Arjun K.', rating: 5, text: 'My go-to place for late-night cravings. The spicy mexican shawarma is a must-try.' }
  ],
  settings: {
    whatsappNumber: '919381426852',
    instagramUrl: 'https://www.instagram.com/shawarmazone___?utm_source=qr&igsh=ZzZ0ZW42NWRnbXpx',
    address: 'Shop 14, Food Street Area, City Center',
    phone: '9381426852',
    workingHours: '12:00 PM - 1:00 AM Daily'
  }
};

const itemsList = {
  'Shawarma': [
    { n: 'Regular Chicken Shawarma', p: 120 },
    { n: 'Chicken Shawarma Salad', p: 140 },
    { n: 'Peri Peri Chicken Shawarma', p: 130 },
    { n: 'French Fries Chicken Shawarma', p: 150 },
    { n: 'Cheese Chicken Shawarma', p: 150 },
    { n: 'Dry Fruit Shawarma', p: 170 },
    { n: 'Peri Peri Cheese Shawarma', p: 160 },
    { n: 'Special Chicken Khubz Shawarma', p: 140 },
    { n: 'Khubz Salad Shawarma', p: 150 },
    { n: 'Wheat Chicken Shawarma', p: 130 },
    { n: 'Wheat Chicken Salad Shawarma', p: 150 },
    { n: 'Special Chicken Nugget Shawarma', p: 160 },
    { n: 'Paneer Shawarma', p: 130 },
    { n: 'Loaded Shawarma Bowl', p: 180 }
  ],
  'Thick Shakes': [
    { n: 'Choco Chip Thick Shake', p: 140 },
    { n: 'Oreo Thick Shake', p: 140 },
    { n: 'Vanilla Mountain Thick Shake', p: 130 },
    { n: 'KitKat Thick Shake', p: 150 },
    { n: 'Butterscotch Balls Thick Shake', p: 140 },
    { n: 'Strawberry Thick Shake', p: 130 },
    { n: '5 Star Thick Shake', p: 140 },
    { n: 'Snickers Thick Shake', p: 150 }
  ],
  'Choco Cream Shakes': [
    { n: 'Chocolate Shake', p: 120 },
    { n: 'Caramel Shake', p: 130 },
    { n: 'Ferrero Shake', p: 160 },
    { n: 'Choco Chip Cream Shake', p: 140 },
    { n: 'Dry Fruit Shake', p: 170 },
    { n: 'Nutella Cookies Shake', p: 160 },
    { n: 'White Chocolate Shake', p: 140 }
  ],
  'Nutella Special': [
    { n: 'Choco Chip Nutella Shake', p: 160 },
    { n: 'Nutella Nuts Shake', p: 170 },
    { n: 'Nutella Oreo Shake', p: 160 },
    { n: 'Nutella Peanut Butter Shake', p: 160 },
    { n: 'Nutella Dry Fruit Shake', p: 180 }
  ],
  'Fruits Special': [
    { n: 'Mango Thick Shake', p: 130 },
    { n: 'Pineapple Thick Shake', p: 130 },
    { n: 'Orange Thick Shake', p: 120 },
    { n: 'Strawberry Thick Shake', p: 130 },
    { n: 'Green Apple Thick Shake', p: 140 },
    { n: 'Sitaphal Thick Shake', p: 150 },
    { n: 'Litchi Thick Shake', p: 140 }
  ],
  'Burgers': [
    { n: 'Chicken Burger', p: 120 },
    { n: 'Paneer Burger', p: 110 },
    { n: 'Veg Burger', p: 90 }
  ],
  'Sandwiches': [
    { n: 'Chicken Sandwich', p: 130 },
    { n: 'Paneer Sandwich', p: 120 },
    { n: 'Veg Sandwich', p: 100 }
  ],
  'Quick Bites': [
    { n: 'French Fries', p: 80 },
    { n: 'Peri Peri Fries', p: 90 },
    { n: 'Salted Fries', p: 80 },
    { n: 'Chicken Nuggets', p: 120 },
    { n: 'Veg Nuggets', p: 100 },
    { n: 'Chicken Wings', p: 150 },
    { n: 'Chicken Popcorn', p: 130 },
    { n: 'Chicken Garlic Fingers', p: 140 },
    { n: 'Veg Fingers', p: 110 },
    { n: 'Falafel', p: 100 },
    { n: 'Potato Cheese Balls', p: 120 },
    { n: 'Potato Wedges', p: 100 },
    { n: 'Chicken Lollipop', p: 160 }
  ],
  'Momos': [
    { n: 'Chicken Momos', p: 120 },
    { n: 'Veg Momos', p: 100 },
    { n: 'Paneer Momos', p: 130 },
    { n: 'Chicken Cheese Momos', p: 140 }
  ],
  'Mojitos': [
    { n: 'Virgin Mojito', p: 90 },
    { n: 'Blue Moon', p: 110 },
    { n: 'Mango', p: 100 },
    { n: 'Strawberry', p: 100 },
    { n: 'Mint', p: 90 },
    { n: 'Pineapple', p: 100 },
    { n: 'Orange', p: 100 },
    { n: 'Kala Khatta', p: 110 }
  ],
  'Maggi': [
    { n: 'Classic Chicken Maggi', p: 100 },
    { n: 'Veg Special Maggi', p: 80 }
  ]
};

const categoryModifiers = {
  'Shawarma': 'authentic chicken shawarma wrap on plate',
  'Thick Shakes': 'creamy thick gourmet milkshake in glass with straw',
  'Choco Cream Shakes': 'chocolate cream dessert shake in tall glass',
  'Nutella Special': 'nutella hazelnut chocolate shake decadent',
  'Fruits Special': 'fresh fruit milkshake colorful natural',
  'Burgers': 'juicy premium burger on wooden board',
  'Sandwiches': 'grilled sandwich toast on plate',
  'Quick Bites': 'crispy fried appetizer snack platter',
  'Momos': 'steamed or fried momos dumplings in basket',
  'Mojitos': 'refreshing mojito cocktail with ice and mint',
  'Maggi': 'steaming hot maggi noodle bowl',
  'Combo Offers': 'complete restaurant combo meal platter'
};

let itemIdCounter = 1;

for (const [category, items] of Object.entries(itemsList)) {
  for (const item of items) {
    const modifier = categoryModifiers[category] || 'restaurant food photography';
    const seed = Math.floor(Math.random() * 10000);
    const prompt = encodeURIComponent(`${item.n}, ${modifier}, realistic restaurant photography, natural lighting, centered, 8k resolution`);
    const image = `https://image.pollinations.ai/prompt/${prompt}?width=400&height=400&nologo=true&seed=${seed}`;
    
    data.menuItems.push({
      id: 'item_' + itemIdCounter++,
      name: item.n,
      categoryId: category,
      description: 'Freshly prepared ' + item.n.toLowerCase() + ' with authentic flavors.',
      price: item.p,
      image: image,
      status: 'Available',
      isFeatured: false
    });
  }
}

const combosList = [
  { n: 'Combo 1', desc: 'Chicken Shawarma + Fries + Coke', p: 299, op: 349 },
  { n: 'Combo 2', desc: 'Chicken Shawarma + Mojito (Any) + Chicken Popcorn', p: 299, op: 349 },
  { n: 'Combo 3', desc: 'Chicken Sandwich + Veg Lollipop + Fries', p: 299, op: 349 },
  { n: 'Combo 4', desc: 'Veg Cheese Sandwich + Mojito (Any) + Peri-Peri Fries', p: 299, op: 349 },
  { n: 'Combo 5', desc: 'Chicken Burger + Thick Shake (Any) + Fries', p: 319, op: 379 },
  { n: 'Combo 6', desc: 'Jumbo Shawarma + Fries + Mojito (Any)', p: 329, op: 389 },
  { n: 'Combo 7', desc: '2 Classic Shawarma + 2 Fries + 1 Coke', p: 419, op: 499 },
  { n: 'Combo 8', desc: 'Chicken Burger + Chicken Nuggets + Shawarma + Fries + Mojito', p: 560, op: 660 }
];

let comboIdCounter = 1;
for (const combo of combosList) {
  const seed = Math.floor(Math.random() * 10000) + 50000;
  const prompt = encodeURIComponent(`${combo.n}: ${combo.desc}, complete restaurant meal platter, food photography, top view, natural lighting, seed=${seed}`);
  const image = `https://image.pollinations.ai/prompt/${prompt}?width=400&height=400&nologo=true&seed=${seed}`;
  
  data.combos.push({
    id: 'c_' + comboIdCounter++,
    name: combo.n,
    description: combo.desc,
    price: combo.p,
    originalPrice: combo.op,
    image: image,
    status: 'Available'
  });
}

data.categories.forEach(cat => {
  const catItems = data.menuItems.filter(i => i.categoryId === cat);
  catItems.slice(0, 3).forEach(i => i.isFeatured = true);
});

fs.writeFileSync('src/data/initialData.js', 'export const initialData = ' + JSON.stringify(data, null, 2) + ';\n');
console.log('Successfully generated initialData.js');
