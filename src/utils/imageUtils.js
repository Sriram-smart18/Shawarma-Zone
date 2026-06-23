export const getCategoryFallback = (category) => {
  const categoryKeywords = {
    'Shawarma': 'chicken shawarma wrap',
    'Thick Shakes': 'thick milkshake glass',
    'Choco Cream Shakes': 'chocolate milkshake',
    'Nutella Special': 'chocolate hazelnut shake',
    'Fruits Special': 'fruit smoothie colorful',
    'Burgers': 'delicious burger board',
    'Sandwiches': 'grilled sandwich plate',
    'Quick Bites': 'fried snacks platter',
    'Momos': 'steamed dumplings momos',
    'Mojitos': 'cold mojito mint',
    'Maggi': 'maggi noodles bowl',
    'Combo Offers': 'food combo meal'
  };

  const keyword = categoryKeywords[category] || 'restaurant food';
  // Use a generic pollinations URL as a fallback, slightly different prompt to avoid exact repetition
  return `https://image.pollinations.ai/prompt/${encodeURIComponent(keyword + ' realistic food photography, centered, 4k')}?width=400&height=400&nologo=true`;
};
