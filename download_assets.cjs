const fs = require('fs');
const https = require('https');
const http = require('http');
const path = require('path');

// Read initialData.js and extract the JSON object
const dataPath = './src/data/initialData.js';
const content = fs.readFileSync(dataPath, 'utf8');
const jsonStr = content.replace('export const initialData = ', '').replace(/;\s*$/, '');
const data = eval('(' + jsonStr + ')');

const categories = data.categories;
const menuItems = data.menuItems;
const combos = data.combos;

const baseDir = path.join(__dirname, 'src', 'assets', 'images');

// Create base directory
if (!fs.existsSync(baseDir)) {
  fs.mkdirSync(baseDir, { recursive: true });
}

// Convert category string to folder name
const getFolderName = (category) => category.toLowerCase().replace(/\s+/g, '-');
const getFileName = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.jpg';

// Ensure all category folders exist
categories.forEach(cat => {
  const dir = path.join(baseDir, getFolderName(cat));
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});
if (!fs.existsSync(path.join(baseDir, 'combos'))) {
  fs.mkdirSync(path.join(baseDir, 'combos'), { recursive: true });
}

const downloadImage = (url, filepath) => {
  return new Promise((resolve, reject) => {
    if (fs.existsSync(filepath)) {
      const stats = fs.statSync(filepath);
      if (stats.size > 0) {
        return resolve();
      } else {
        fs.unlinkSync(filepath);
      }
    }
    
    const requestLib = url.startsWith('https') ? https : http;
    const request = requestLib.get(url, (response) => {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        // Handle redirect properly for relative URLs
        const redirectUrl = new URL(response.headers.location, url).href;
        resolve(downloadImage(redirectUrl, filepath));
        return;
      }
      
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to get '${url}' (${response.statusCode})`));
        return;
      }
      
      const file = fs.createWriteStream(filepath);
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`Downloaded: ${filepath}`);
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(filepath, () => {});
      reject(err);
    });
    
    // Timeout
    request.setTimeout(15000, () => {
      request.destroy();
      reject(new Error('Request timeout'));
    });
  });
};

const tasks = [];

// Use loremflickr for highly reliable, fast, free, unique food images without rate limits
menuItems.forEach((item, index) => {
  const folder = getFolderName(item.categoryId);
  const file = getFileName(item.name);
  const filepath = path.join(baseDir, folder, file);
  
  // Use category keywords to get better matches
  let keyword = "food,meal";
  if (folder.includes('shawarma')) keyword = "shawarma,wrap,food";
  if (folder.includes('shake')) keyword = "milkshake,drink";
  if (folder.includes('burger')) keyword = "burger,food";
  if (folder.includes('sandwich')) keyword = "sandwich,food";
  if (folder.includes('quick-bites')) keyword = "fries,snack";
  if (folder.includes('momos')) keyword = "dumplings,food";
  if (folder.includes('mojitos')) keyword = "mojito,cocktail";
  if (folder.includes('maggi')) keyword = "noodles,bowl";

  const url = `https://loremflickr.com/400/400/${keyword}/all?lock=${index + 100}`;
  tasks.push({ url, filepath });
});

combos.forEach((combo, index) => {
  const filepath = path.join(baseDir, 'combos', getFileName(combo.name));
  const url = `https://loremflickr.com/400/400/fastfood,combo/all?lock=${index + 500}`;
  tasks.push({ url, filepath });
});

categories.forEach((cat, index) => {
  const folder = getFolderName(cat);
  const filepath = path.join(baseDir, folder, 'fallback.jpg');
  const url = `https://loremflickr.com/400/400/food/all?lock=${index + 900}`;
  tasks.push({ url, filepath });
});

tasks.push({ 
  url: `https://loremflickr.com/400/400/fastfood/all?lock=999`, 
  filepath: path.join(baseDir, 'combos', 'fallback.jpg') 
});

const MAX_CONCURRENT = 10;
async function runDownloads() {
  console.log(`Starting ${tasks.length} downloads from LoremFlickr...`);
  
  for (let i = 0; i < tasks.length; i += MAX_CONCURRENT) {
    const chunk = tasks.slice(i, i + MAX_CONCURRENT);
    try {
      await Promise.all(chunk.map(async (task) => {
        try {
          await downloadImage(task.url, task.filepath);
        } catch (e) {
          console.error(`Error downloading ${task.url}: ${e.message}`);
        }
      }));
    } catch (e) {
      console.error(e);
    }
  }
  console.log('All downloads finished!');
}

runDownloads();
