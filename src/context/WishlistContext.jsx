import { createContext, useContext, useState, useEffect, useRef } from 'react';
import { useToast } from './ToastContext';

const WishlistContext = createContext(null);

const DOUBLE_FIRE_WINDOW_MS = 500;

export const WishlistProvider = ({ children }) => {
  const { showToast } = useToast();
  const [items, setItems] = useState(() => {
    const stored = localStorage.getItem('shopsphere_wishlist');
    return stored ? JSON.parse(stored) : [];
  });
  const lastToggleRef = useRef({});

  useEffect(() => {
    localStorage.setItem('shopsphere_wishlist', JSON.stringify(items));
  }, [items]);

  const isWishlisted = (productId) => items.some((i) => i._id === productId);

  const toggleWishlist = (product) => {
    const now = Date.now();
    const last = lastToggleRef.current[product._id] || 0;
    if (now - last < DOUBLE_FIRE_WINDOW_MS) return;
    lastToggleRef.current[product._id] = now;

    const alreadyIn = items.some((i) => i._id === product._id);
    showToast(
      alreadyIn ? `${product.name} removed from wishlist` : `${product.name} added to wishlist`,
      alreadyIn ? 'wishlist_remove' : 'wishlist_add'
    );

    setItems((prev) =>
      prev.some((i) => i._id === product._id)
        ? prev.filter((i) => i._id !== product._id)
        : [...prev, product]
    );
  };

  const removeFromWishlist = (productId) => {
    setItems((prev) => prev.filter((i) => i._id !== productId));
  };

  const clearWishlist = () => setItems([]);

  return (
    <WishlistContext.Provider value={{ items, isWishlisted, toggleWishlist, removeFromWishlist, clearWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
