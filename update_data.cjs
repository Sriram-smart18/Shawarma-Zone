const fs = require('fs');
const path = require('path');

const dataPath = './src/data/initialData.js';
const content = fs.readFileSync(dataPath, 'utf8');
const jsonStr = content.replace('export const initialData = ', '').replace(/;\s*$/, '');
const data = eval('(' + jsonStr + ')');

const getFolderName = (category) => category.toLowerCase().replace(/\s+/g, '-');
const getFileName = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.jpg';

data.menuItems.forEach(item => {
  const folder = getFolderName(item.categoryId);
  const file = getFileName(item.name);
  // We use just the relative string, e.g. "shawarma/item.jpg"
  item.image = `${folder}/${file}`;
});

data.combos.forEach(combo => {
  const file = getFileName(combo.name);
  combo.image = `combos/${file}`;
});

const newContent = `export const initialData = ${JSON.stringify(data, null, 2)};\n`;
fs.writeFileSync(dataPath, newContent, 'utf8');
console.log('Updated initialData.js with local paths');
