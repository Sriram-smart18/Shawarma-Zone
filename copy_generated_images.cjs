/**
 * copy_generated_images.cjs
 * Copies AI-generated images from the brain artifacts dir into
 * src/assets/images/[category]/ with the correct filenames so that
 * initialData.js image paths resolve correctly via imageRegistry.js
 */
const fs   = require('fs');
const path = require('path');

const BRAIN = path.join('C:\\Users\\patar\\.gemini\\antigravity\\brain\\2ada6446-c10a-4332-aa45-aa8a9399d2ef');
const DEST  = path.join(__dirname, 'src', 'assets', 'images');

// map: [source filename in brain dir] -> [destination relative path inside DEST]
const copies = [
  // Shawarma (items 1-3)
  ['shawarma_regular_chicken_1779174217690.png',  'shawarma/regular-chicken-shawarma.jpg'],
  ['shawarma_chicken_salad_1779174235595.png',    'shawarma/chicken-shawarma-salad.jpg'],
  ['shawarma_peri_peri_1779174253553.png',        'shawarma/peri-peri-chicken-shawarma.jpg'],

  // Thick Shakes (items 1-3)
  ['thick_shake_choco_chip_1779174282086.png',   'thick-shakes/choco-chip-thick-shake.jpg'],
  ['thick_shake_oreo_1779174298653.png',         'thick-shakes/oreo-thick-shake.jpg'],
  ['thick_shake_vanilla_1779174314114.png',      'thick-shakes/vanilla-mountain-thick-shake.jpg'],

  // Choco Cream Shakes (items 1-3)
  ['choco_cream_chocolate_1779174341283.png',    'choco-cream-shakes/chocolate-shake.jpg'],
  ['choco_cream_caramel_1779174360539.png',      'choco-cream-shakes/caramel-shake.jpg'],
  ['choco_cream_ferrero_1779174375793.png',      'choco-cream-shakes/ferrero-shake.jpg'],

  // Nutella Special (items 1-3)
  ['nutella_choco_chip_1779174404723.png',       'nutella-special/choco-chip-nutella-shake.jpg'],
  ['nutella_nuts_1779174422626.png',             'nutella-special/nutella-nuts-shake.jpg'],
  ['nutella_oreo_1779174441796.png',             'nutella-special/nutella-oreo-shake.jpg'],

  // Fruits Special (items 1-2 – orange ran out of quota, using existing)
  ['fruits_mango_1779174470271.png',             'fruits-special/mango-thick-shake.jpg'],
  ['fruits_pineapple_1779174485628.png',         'fruits-special/pineapple-thick-shake.jpg'],
];

let ok = 0, skip = 0;

for (const [src, dest] of copies) {
  const srcPath  = path.join(BRAIN, src);
  const destPath = path.join(DEST, dest);

  if (!fs.existsSync(srcPath)) {
    console.warn(`MISSING source: ${src}`);
    skip++;
    continue;
  }

  // Ensure dest dir exists
  fs.mkdirSync(path.dirname(destPath), { recursive: true });

  fs.copyFileSync(srcPath, destPath);
  const kb = Math.round(fs.statSync(destPath).size / 1024);
  console.log(`Copied (${kb}KB): ${dest}`);
  ok++;
}

console.log(`\nDone — ${ok} copied, ${skip} skipped.`);
