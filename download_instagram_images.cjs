/**
 * download_instagram_images.cjs
 * Downloads 4 premium Instagram gallery images from Unsplash
 */
const https = require('https');
const fs    = require('fs');
const path  = require('path');

const DEST = path.join(__dirname, 'src', 'assets', 'images', 'instagram');

const photos = [
  // Shawarma close-up — moody dark food shot
  { file: 'ig-post-1.jpg',
    url: 'https://images.unsplash.com/photo-1561651188-d207bbec4ec3?w=600&q=90&fit=crop&crop=center' },
  // Thick shake / dessert drink
  { file: 'ig-post-2.jpg',
    url: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=90&fit=crop&crop=center' },
  // Gourmet burger
  { file: 'ig-post-3.jpg',
    url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=90&fit=crop&crop=center' },
  // Fresh mojito / drink
  { file: 'ig-post-4.jpg',
    url: 'https://images.unsplash.com/photo-1587223962930-cb7f31384c19?w=600&q=90&fit=crop&crop=center' },
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    const file = fs.createWriteStream(dest);
    https.get(url, res => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        file.close(); fs.unlinkSync(dest);
        return download(res.headers.location, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        file.close(); fs.unlinkSync(dest);
        return reject(new Error(`HTTP ${res.statusCode}`));
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        const kb = Math.round(fs.statSync(dest).size / 1024);
        console.log(`✓ ${path.basename(dest)} (${kb}KB)`);
        resolve();
      });
    }).on('error', err => { fs.unlink(dest, () => {}); reject(err); });
  });
}

(async () => {
  let ok = 0, fail = 0;
  for (const { file, url } of photos) {
    const dest = path.join(DEST, file);
    try { await download(url, dest); ok++; }
    catch (e) { console.error(`✗ ${file}: ${e.message}`); fail++; }
  }
  console.log(`\nDone — ${ok} downloaded, ${fail} failed.`);
})();
