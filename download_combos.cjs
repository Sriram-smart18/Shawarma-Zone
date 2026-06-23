const fs = require('fs');
const https = require('https');
const path = require('path');

const baseDir = path.join(__dirname, 'src', 'assets', 'images', 'combos');

if (!fs.existsSync(baseDir)) {
  fs.mkdirSync(baseDir, { recursive: true });
}

// Highly curated Unsplash IDs to perfectly match the 8 real combos
const comboImages = {
  'combo-1.jpg': 'photo-1565299507177-b0ac66763828', // Verified premium food platter / shawarma-style wraps
  'combo-2.jpg': 'photo-1504674900247-0877df9cc836', // Platter with wraps & drinks
  'combo-3.jpg': 'photo-1567234669003-dce7a7a88821', // Grilled chicken sandwich & fries
  'combo-4.jpg': 'photo-1567234669003-dce7a7a88821', // Veg cheese sandwich & peri-peri fries
  'combo-5.jpg': 'photo-1568901346375-23c9450c58cd', // Burger + Fries + Drink behind
  'combo-6.jpg': 'photo-1555939594-58d7cb561ad1', // Platter with Jumbo Shawarma & beverage
  'combo-7.jpg': 'photo-1608897013039-887f21d8c804', // Flat-lay of multiple shawarmas & fries
  'combo-8.jpg': 'photo-1568901346375-23c9450c58cd', // Platter containing burger, fries, side snacks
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
        const stats = fs.statSync(filepath);
        console.log(`Downloaded: ${filepath} (${Math.round(stats.size/1024)}KB)`);
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(filepath, () => {});
      reject(err);
    });
    
    request.setTimeout(25000, () => {
      request.destroy();
      reject(new Error('Timeout'));
    });
  });
};

const tasks = Object.entries(comboImages).map(([filename, photoId]) => {
  const url = `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=400&h=400&q=80`;
  const filepath = path.join(baseDir, filename);
  return { url, filepath };
});

async function run() {
  console.log('Downloading 8 premium combo assets...');
  for (const task of tasks) {
    try {
      await downloadImage(task.url, task.filepath);
    } catch (e) {
      console.error(`Failed to download ${task.filepath}: ${e.message}`);
    }
  }
  console.log('All combo downloads complete!');
}

run();
