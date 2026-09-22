import { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { showToast } = useToast();
  const [items, setItems] = useState(() => {
    const stored = localStorage.getItem('shopsphere_cart');
    return stored ? JSON.parse(stored) : [];
  });
  const [buyNowItem, setBuyNowItemState] = useState(null);

  useEffect(() => {
    localStorage.setItem('shopsphere_cart', JSON.stringify(items));
  }, [items]);

  const addToCart = (product, quantity = 1) => {
    showToast(`${product.name} added to cart`, 'success');
    setItems((prev) => {
      const existing = prev.find((i) => i.productId === product._id);
      if (existing) {
        return prev.map((i) =>
          i.productId === product._id ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      const price = product.discountPrice > 0 ? product.discountPrice : product.price;
      return [
        ...prev,
        {
          productId: product._id,
          name: product.name,
          image: product.images?.[0] || '',
          price,
          sellerName: product.seller?.storeName || 'ShopSphere',
          quantity,
        },
      ];
    });
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return;
    setItems((prev) => prev.map((i) => (i.productId === productId ? { ...i, quantity } : i)));
  };

  const removeFromCart = (productId) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  };

  const clearCart = () => setItems([]);

  // "Buy now" — a single-item purchase that skips the cart entirely.
  // Kept in memory (not localStorage) so it survives a login redirect
  // during checkout but never lingers as leftover cart state.
  const setBuyNowItem = (product, quantity = 1) => {
    const price = product.discountPrice > 0 ? product.discountPrice : product.price;
    setBuyNowItemState({
      productId: product._id,
      name: product.name,
      image: product.images?.[0] || '',
      price,
      sellerName: product.seller?.storeName || 'ShopSphere',
      quantity,
    });
  };

  const clearBuyNowItem = () => setBuyNowItemState(null);

  const itemsPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shippingPrice = itemsPrice > 5000 || itemsPrice === 0 ? 0 : 150;
  const taxPrice = Math.round(itemsPrice * 0.13);
  const totalAmount = itemsPrice + shippingPrice + taxPrice;

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        itemsPrice,
        shippingPrice,
        taxPrice,
        totalAmount,
        buyNowItem,
        setBuyNowItem,
        clearBuyNowItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
