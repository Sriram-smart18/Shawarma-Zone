// Create a registry of all local images in src/assets/images
// We use eager: true so they are available synchronously
const imageModules = import.meta.glob('../assets/images/**/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' });

/**
 * Resolves a category and filename string into the Vite-hashed asset URL.
 * @param {string} path - The relative path like "shawarma/regular-chicken-shawarma.jpg"
 * @returns {string} - The fully resolved URL or undefined if not found
 */
export const getLocalImage = (path) => {
  if (!path) return undefined;
  
  // Format the key to match how import.meta.glob returns it
  // The glob resolves to relative paths like '../assets/images/shawarma/foo.jpg'
  const lookupKey = `../assets/images/${path}`;
  
  return imageModules[lookupKey];
};

/**
 * Gets the correct category fallback image
 * @param {string} category - The unformatted category name (e.g. "Thick Shakes")
 * @returns {string} - The fully resolved fallback URL
 */
export const getCategoryFallback = (category) => {
  if (!category) return getLocalImage('shawarma/fallback.jpg');
  
  const folderName = category.toLowerCase().replace(/\s+/g, '-');
  const fallbackPath = `${folderName}/fallback.jpg`;
  
  const img = getLocalImage(fallbackPath);
  // Default to shawarma fallback if specific category fallback is somehow missing
  return img || getLocalImage('shawarma/fallback.jpg');
};
