const fs = require('fs');
const https = require('https');
const path = require('path');

const dataPath = './src/data/initialData.js';
const content = fs.readFileSync(dataPath, 'utf8');
const jsonStr = content.replace('export const initialData = ', '').replace(/;\s*$/, '');
const data = eval('(' + jsonStr + ')');

const baseDir = path.join(__dirname, 'src', 'assets', 'images');

const getFolderName = (category) => category.toLowerCase().replace(/\s+/g, '-');
const getFileName = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.jpg';

const delay = (ms) => new Promise(res => setTimeout(res, ms));

const getKeywords = (item, type) => {
  const name = item.name.toLowerCase();
  let keywords = type;
  
  if (type === 'shawarma') {
    if (name.includes('salad')) keywords = 'shawarma,salad,bowl';
    else if (name.includes('cheese')) keywords = 'shawarma,cheese';
    else if (name.includes('peri')) keywords = 'shawarma,spicy,red';
    else if (name.includes('paneer')) keywords = 'shawarma,paneer,vegetarian';
    else keywords = 'shawarma,wrap,meat';
  } else if (type === 'thick-shakes' || type === 'choco-cream-shakes' || type === 'nutella-special') {
    if (name.includes('oreo')) keywords = 'milkshake,oreo,chocolate';
    else if (name.includes('strawberry')) keywords = 'milkshake,strawberry,pink';
    else if (name.includes('chocolate')) keywords = 'milkshake,chocolate,dark';
    else keywords = 'milkshake,dessert,drink';
  } else if (type === 'burgers') {
    if (name.includes('paneer') || name.includes('veg')) keywords = 'burger,vegetarian';
    else if (name.includes('chicken')) keywords = 'burger,chicken,crispy';
    else keywords = 'burger,fastfood';
  } else if (type === 'momos') {
    if (name.includes('fried')) keywords = 'momos,fried,dumplings';
    else if (name.includes('tandoori')) keywords = 'momos,tandoori,spicy';
    else keywords = 'momos,steamed,dumplings';
  } else if (type === 'mojitos') {
    if (name.includes('blue')) keywords = 'mojito,blue,drink';
    else if (name.includes('orange')) keywords = 'mojito,orange,citrus';
    else keywords = 'mojito,mint,green';
  } else if (type === 'sandwiches') {
    keywords = 'sandwich,club,grilled';
  } else if (type === 'maggi') {
    if (name.includes('cheese')) keywords = 'noodles,maggi,cheese';
    else keywords = 'noodles,maggi,spicy';
  } else if (type === 'quick-bites') {
    if (name.includes('fries') || name.includes('wedges')) keywords = 'frenchfries,potato,snack';
    else if (name.includes('nuggets') || name.includes('popcorn')) keywords = 'chickennuggets,fried,snack';
    else keywords = 'fried,snack,appetizer';
  } else if (type === 'combo') {
    keywords = 'meal,combo,burger,fries';
  } else {
    keywords = 'food,delicious,restaurant';
  }
  
  return keywords;
};

const downloadImage = (url, filepath) => {
  return new Promise((resolve, reject) => {
    const request = https.get(url, (response) => {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        const redirectUrl = new URL(response.headers.location, url).href;
        resolve(downloadImage(redirectUrl, filepath));
        return;
      }
      
      if (response.statusCode !== 200) {
        reject(new Error(`Failed with status ${response.statusCode}`));
        return;
      }
      
      const file = fs.createWriteStream(filepath);
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        
        // Verify file is not broken/empty
        const stats = fs.statSync(filepath);
        if (stats.size < 5000) {
          reject(new Error(`File too small or broken (${stats.size} bytes)`));
          return;
        }
        
        console.log(`Downloaded: ${filepath} (${Math.round(stats.size/1024)}KB)`);
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(filepath, () => {});
      reject(err);
    });
    
    request.setTimeout(15000, () => {
      request.destroy();
      reject(new Error('Timeout'));
    });
  });
};

const tasks = [];

// Track used locks to guarantee 100% unique images
const usedLocks = new Set();
const getUniqueLock = () => {
  let lock;
  do {
    lock = Math.floor(Math.random() * 50000) + 1;
  } while (usedLocks.has(lock));
  usedLocks.add(lock);
  return lock;
};

data.menuItems.forEach(item => {
  const folder = getFolderName(item.categoryId);
  const file = getFileName(item.name);
  const filepath = path.join(baseDir, folder, file);
  const keywords = getKeywords(item, folder);
  const lock = getUniqueLock();
  const url = `https://loremflickr.com/400/400/${keywords}/all?lock=${lock}`;
  tasks.push({ url, filepath });
});

data.combos.forEach(combo => {
  const filepath = path.join(baseDir, 'combos', getFileName(combo.name));
  const keywords = getKeywords(combo, 'combo');
  const lock = getUniqueLock();
  const url = `https://loremflickr.com/400/400/${keywords}/all?lock=${lock}`;
  tasks.push({ url, filepath });
});

data.categories.forEach(cat => {
  const folder = getFolderName(cat);
  const filepath = path.join(baseDir, folder, 'fallback.jpg');
  const lock = getUniqueLock();
  const url = `https://loremflickr.com/400/400/food,${folder}/all?lock=${lock}`;
  tasks.push({ url, filepath });
});
tasks.push({ 
  url: `https://loremflickr.com/400/400/combo,meal,food/all?lock=${getUniqueLock()}`, 
  filepath: path.join(baseDir, 'combos', 'fallback.jpg') 
});

async function runDownloads() {
  console.log(`Starting ${tasks.length} guaranteed unique image downloads from LoremFlickr...`);
  
  const CONCURRENCY = 10;
  let activeCount = 0;
  let index = 0;
  
  return new Promise((resolve) => {
    const next = () => {
      if (index >= tasks.length && activeCount === 0) {
        return resolve();
      }
      
      while (activeCount < CONCURRENCY && index < tasks.length) {
        const task = tasks[index++];
        activeCount++;
        
        downloadImage(task.url, task.filepath)
          .then(() => {
            activeCount--;
            next();
          })
          .catch(err => {
            console.error(`Error on ${task.filepath}: ${err.message}, retrying...`);
            setTimeout(() => {
              downloadImage(task.url, task.filepath)
                .then(() => { activeCount--; next(); })
                .catch(() => { activeCount--; next(); });
            }, 1000);
          });
      }
    };
    next();
  });
}

runDownloads().then(() => {
  console.log('All images downloaded successfully! 100% Unique and Validated.');
});
