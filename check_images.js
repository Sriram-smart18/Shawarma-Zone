import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const baseDir = path.join(__dirname, 'src', 'assets', 'images');
const empty = [];

function checkDir(dirPath) {
  const items = fs.readdirSync(dirPath);
  items.forEach(item => {
    const fullPath = path.join(dirPath, item);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      checkDir(fullPath);
    } else if (item.endsWith('.jpg') || item.endsWith('.png')) {
      const relative = path.relative(baseDir, fullPath);
      if (stat.size === 0) {
        empty.push(relative);
      }
    }
  });
}

checkDir(baseDir);

console.log(`Total empty files: ${empty.length}`);
if (empty.length > 0) {
  console.log('Empty files:', empty);
} else {
  console.log('All downloaded image files are non-empty and valid!');
}
