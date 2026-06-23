/**
 * download_missing_images.cjs
 * Downloads Unsplash images for categories that have no local assets yet.
 * Only downloads the first 3 items per category (homepage previews).
 */
const https = require('https');
const fs    = require('fs');
const path  = require('path');

const DEST = path.join(__dirname, 'src', 'assets', 'images');

// Unsplash direct image URLs (using /photo/{id}/download?ixid=...)
// Using photo IDs that match the food items exactly
const downloads = [
  // ─── Fruits Special – item 3 ─────────────────────────────
  { folder: 'fruits-special', file: 'orange-thick-shake.jpg',
    url: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&q=80&fit=crop&crop=center' },

  // ─── Burgers ──────────────────────────────────────────────
  { folder: 'burgers', file: 'chicken-burger.jpg',
    url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80&fit=crop&crop=center' },
  { folder: 'burgers', file: 'paneer-burger.jpg',
    url: 'https://images.unsplash.com/photo-1550317138-10000687a72b?w=400&q=80&fit=crop&crop=center' },
  { folder: 'burgers', file: 'veg-burger.jpg',
    url: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&q=80&fit=crop&crop=center' },

  // ─── Sandwiches ───────────────────────────────────────────
  { folder: 'sandwiches', file: 'chicken-sandwich.jpg',
    url: 'https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=400&q=80&fit=crop&crop=center' },
  { folder: 'sandwiches', file: 'paneer-sandwich.jpg',
    url: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80&fit=crop&crop=center' },
  { folder: 'sandwiches', file: 'veg-sandwich.jpg',
    url: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?w=400&q=80&fit=crop&crop=center' },

  // ─── Quick Bites ──────────────────────────────────────────
  { folder: 'quick-bites', file: 'french-fries.jpg',
    url: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80&fit=crop&crop=center' },
  { folder: 'quick-bites', file: 'peri-peri-fries.jpg',
    url: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=400&q=80&fit=crop&crop=center' },
  { folder: 'quick-bites', file: 'salted-fries.jpg',
    url: 'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=400&q=80&fit=crop&crop=center' },

  // ─── Momos ────────────────────────────────────────────────
  { folder: 'momos', file: 'chicken-momos.jpg',
    url: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=400&q=80&fit=crop&crop=center' },
  { folder: 'momos', file: 'veg-momos.jpg',
    url: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&q=80&fit=crop&crop=center' },
  { folder: 'momos', file: 'paneer-momos.jpg',
    url: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&q=80&fit=crop&crop=center' },

  // ─── Mojitos ──────────────────────────────────────────────
  { folder: 'mojitos', file: 'virgin-mojito.jpg',
    url: 'https://images.unsplash.com/photo-1587223962930-cb7f31384c19?w=400&q=80&fit=crop&crop=center' },
  { folder: 'mojitos', file: 'blue-moon.jpg',
    url: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&q=80&fit=crop&crop=center' },
  { folder: 'mojitos', file: 'mango.jpg',
    url: 'https://images.unsplash.com/photo-1571091655789-405eb7a3a3a8?w=400&q=80&fit=crop&crop=center' },

  // ─── Maggi ────────────────────────────────────────────────
  { folder: 'maggi', file: 'classic-chicken-maggi.jpg',
    url: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&q=80&fit=crop&crop=center' },
  { folder: 'maggi', file: 'veg-special-maggi.jpg',
    url: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80&fit=crop&crop=center' },

  // ─── Combos ───────────────────────────────────────────────
  { folder: 'combos', file: 'combo-1.jpg',
    url: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&q=80&fit=crop&crop=center' },
  { folder: 'combos', file: 'combo-2.jpg',
    url: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400&q=80&fit=crop&crop=center' },
  { folder: 'combos', file: 'combo-3.jpg',
    url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80&fit=crop&crop=center' },
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    const file = fs.createWriteStream(dest);
    https.get(url, res => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        file.close();
        fs.unlinkSync(dest);
        return download(res.headers.location, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        file.close();
        fs.unlinkSync(dest);
        return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        const kb = Math.round(fs.statSync(dest).size / 1024);
        console.log(`✓ ${path.relative(DEST, dest)} (${kb}KB)`);
        resolve();
      });
    }).on('error', err => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

// Download 4 at a time
async function downloadAll() {
  const BATCH = 4;
  let ok = 0, fail = 0;
  for (let i = 0; i < downloads.length; i += BATCH) {
    const batch = downloads.slice(i, i + BATCH);
    await Promise.all(batch.map(async ({ folder, file, url }) => {
      const dest = path.join(DEST, folder, file);
      if (fs.existsSync(dest) && fs.statSync(dest).size > 5000) {
        console.log(`  skip (exists): ${folder}/${file}`);
        ok++;
        return;
      }
      try {
        await download(url, dest);
        ok++;
      } catch (e) {
        console.error(`✗ ${folder}/${file}: ${e.message}`);
        fail++;
      }
    }));
  }
  console.log(`\nDone — ${ok} OK, ${fail} failed.`);
}

downloadAll();
