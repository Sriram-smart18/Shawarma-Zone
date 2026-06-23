const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, 'src', 'assets', 'images');
const empty = [];
const missing = [];

// List of expected files from download_curated_assets.cjs
const expected = [
  'shawarma/regular-chicken-shawarma.jpg',
  'shawarma/chicken-shawarma-salad.jpg',
  'shawarma/peri-peri-chicken-shawarma.jpg',
  'shawarma/french-fries-chicken-shawarma.jpg',
  'shawarma/cheese-chicken-shawarma.jpg',
  'shawarma/dry-fruit-shawarma.jpg',
  'shawarma/peri-peri-cheese-shawarma.jpg',
  'shawarma/special-chicken-khubz-shawarma.jpg',
  'shawarma/khubz-salad-shawarma.jpg',
  'shawarma/wheat-chicken-shawarma.jpg',
  'shawarma/wheat-chicken-salad-shawarma.jpg',
  'shawarma/special-chicken-nugget-shawarma.jpg',
  'shawarma/paneer-shawarma.jpg',
  'shawarma/loaded-shawarma-bowl.jpg',
  'shawarma/fallback.jpg',
  'thick-shakes/choco-chip-thick-shake.jpg',
  'thick-shakes/oreo-thick-shake.jpg',
  'thick-shakes/vanilla-mountain-thick-shake.jpg',
  'thick-shakes/kitkat-thick-shake.jpg',
  'thick-shakes/butterscotch-balls-thick-shake.jpg',
  'thick-shakes/strawberry-thick-shake.jpg',
  'thick-shakes/5-star-thick-shake.jpg',
  'thick-shakes/snickers-thick-shake.jpg',
  'thick-shakes/fallback.jpg',
  'choco-cream-shakes/chocolate-shake.jpg',
  'choco-cream-shakes/caramel-shake.jpg',
  'choco-cream-shakes/ferrero-shake.jpg',
  'choco-cream-shakes/choco-chip-cream-shake.jpg',
  'choco-cream-shakes/dry-fruit-shake.jpg',
  'choco-cream-shakes/nutella-cookies-shake.jpg',
  'choco-cream-shakes/white-chocolate-shake.jpg',
  'choco-cream-shakes/fallback.jpg',
  'nutella-special/choco-chip-nutella-shake.jpg',
  'nutella-special/nutella-nuts-shake.jpg',
  'nutella-special/nutella-oreo-shake.jpg',
  'nutella-special/nutella-peanut-butter-shake.jpg',
  'nutella-special/nutella-dry-fruit-shake.jpg',
  'nutella-special/fallback.jpg',
  'fruits-special/mango-thick-shake.jpg',
  'fruits-special/pineapple-thick-shake.jpg',
  'fruits-special/orange-thick-shake.jpg',
  'fruits-special/strawberry-thick-shake.jpg',
  'fruits-special/green-apple-thick-shake.jpg',
  'fruits-special/sitaphal-thick-shake.jpg',
  'fruits-special/litchi-thick-shake.jpg',
  'fruits-special/fallback.jpg',
  'burgers/chicken-burger.jpg',
  'burgers/paneer-burger.jpg',
  'burgers/veg-burger.jpg',
  'burgers/fallback.jpg',
  'sandwiches/chicken-sandwich.jpg',
  'sandwiches/paneer-sandwich.jpg',
  'sandwiches/veg-sandwich.jpg',
  'sandwiches/fallback.jpg',
  'quick-bites/french-fries.jpg',
  'quick-bites/peri-peri-fries.jpg',
  'quick-bites/salted-fries.jpg',
  'quick-bites/chicken-nuggets.jpg',
  'quick-bites/veg-nuggets.jpg',
  'quick-bites/chicken-wings.jpg',
  'quick-bites/chicken-popcorn.jpg',
  'quick-bites/chicken-garlic-fingers.jpg',
  'quick-bites/veg-fingers.jpg',
  'quick-bites/falafel.jpg',
  'quick-bites/potato-cheese-balls.jpg',
  'quick-bites/potato-wedges.jpg',
  'quick-bites/chicken-lollipop.jpg',
  'quick-bites/fallback.jpg',
  'momos/chicken-momos.jpg',
  'momos/veg-momos.jpg',
  'momos/paneer-momos.jpg',
  'momos/chicken-cheese-momos.jpg',
  'momos/fallback.jpg',
  'mojitos/virgin-mojito.jpg',
  'mojitos/blue-moon.jpg',
  'mojitos/mango.jpg',
  'mojitos/strawberry.jpg',
  'mojitos/mint.jpg',
  'mojitos/pineapple.jpg',
  'mojitos/orange.jpg',
  'mojitos/kala-khatta.jpg',
  'mojitos/fallback.jpg',
  'maggi/classic-chicken-maggi.jpg',
  'maggi/veg-special-maggi.jpg',
  'maggi/fallback.jpg',
  'combos/combo-1.jpg',
  'combos/combo-2.jpg',
  'combos/combo-3.jpg',
  'combos/combo-4.jpg',
  'combos/combo-5.jpg',
  'combos/combo-6.jpg',
  'combos/combo-7.jpg',
  'combos/combo-8.jpg',
  'combos/combo-9.jpg',
  'combos/fallback.jpg'
];

expected.forEach(relPath => {
  const fullPath = path.join(baseDir, relPath);
  if (!fs.existsSync(fullPath)) {
    missing.push(relPath);
  } else {
    const stat = fs.statSync(fullPath);
    if (stat.size === 0) {
      empty.push(relPath);
    }
  }
});

console.log(`Audited expected files. Missing: ${missing.length}, Empty: ${empty.length}`);
if (missing.length > 0) console.log('Missing files:', missing);
if (empty.length > 0) console.log('Empty files:', empty);
