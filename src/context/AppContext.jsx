import { createContext, useContext, useState, useEffect } from 'react';
import { initialData } from '../data/initialData';

const AppContext = createContext();

const loadData = (key, fallback) => {
  try {
    const stored = localStorage.getItem(key);
    if (stored) return JSON.parse(stored);
    localStorage.setItem(key, JSON.stringify(fallback));
    return fallback;
  } catch {
    return fallback;
  }
};

export const AppProvider = ({ children }) => {
  const [menuItems, setMenuItems] = useState(() => loadData('sz_menuItems_v14', initialData.menuItems));
  const [combos, setCombos] = useState(() => loadData('sz_combos_v14', initialData.combos));
  const [categories] = useState(() => loadData('sz_categories_v14', initialData.categories));
  const [reviews] = useState(() => loadData('sz_reviews_v14', initialData.reviews));
  const [settings, setSettings] = useState(() => loadData('sz_settings_v14', initialData.settings));
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    try {
      return localStorage.getItem('sz_isAdminAuthenticated') === 'true';
    } catch {
      return false;
    }
  });
  const [cart, setCart] = useState([]);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('sz_theme') || 'light';
    } catch {
      return 'light';
    }
  });
  
  // Create safe cart that removes Hidden items
  const safeCart = cart.filter(cartItem => {
    // Find the current status of the item
    let currentItem = menuItems.find(i => i.id === cartItem.id);
    if (!currentItem) currentItem = combos.find(c => c.id === cartItem.id);
    
    // If it's hidden or deleted, don't show it in cart
    if (!currentItem || currentItem.status === 'Hidden') return false;
    return true;
  });
  
  // Load data from LocalStorage or seed initial data
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('sz_theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  // Sync methods
  const updateMenuItems = (newItems) => {
    setMenuItems(newItems);
    localStorage.setItem('sz_menuItems_v14', JSON.stringify(newItems));
  };
  
  const updateCombos = (newCombos) => {
    setCombos(newCombos);
    localStorage.setItem('sz_combos_v14', JSON.stringify(newCombos));
  };
  
  const updateSettings = (newSettings) => {
    setSettings(newSettings);
    localStorage.setItem('sz_settings_v14', JSON.stringify(newSettings));
  };

  const loginAdmin = (username, password) => {
    if (username === 'admin' && password === 'admin123') {
      setIsAdminAuthenticated(true);
      localStorage.setItem('sz_isAdminAuthenticated', 'true');
      return true;
    }
    return false;
  };
  
  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
    localStorage.removeItem('sz_isAdminAuthenticated');
  };

  // Cart methods
  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };
  
  const updateCartQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity } : i));
  };

  const clearCart = () => setCart([]);

  return (
    <AppContext.Provider value={{
      menuItems, updateMenuItems,
      combos, updateCombos,
      categories,
      reviews,
      settings, updateSettings,
      isAdminAuthenticated, loginAdmin, logoutAdmin,
      cart: safeCart, addToCart, removeFromCart, updateCartQuantity, clearCart,
      theme, toggleTheme
    }}>
      {children}
    </AppContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAppContext = () => useContext(AppContext);
