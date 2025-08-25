import { useState, useEffect, useCallback } from "react";
import { FREE_GIFT, THRESHOLD } from "../lib/constants";

export function useCart() {
  const [items, setItems] = useState([]);

  const subtotal = items
    .filter(item => item.product.id !== FREE_GIFT.id)
    .reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    console.log("subtotal",subtotal)

  const hasFreeGift = items.some(item => item.product.id === FREE_GIFT.id);

  useEffect(() => {
    if (subtotal >= THRESHOLD && !hasFreeGift) {
      setItems(prev => [...prev, { product: FREE_GIFT, quantity: 1 }]);
    } else if (subtotal < THRESHOLD && hasFreeGift) {
      setItems(prev => prev.filter(item => item.product.id !== FREE_GIFT.id));
    }
  }, [subtotal, hasFreeGift]);

  const addToCart = useCallback((product, quantity) => {
    setItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    if (productId === FREE_GIFT.id) return;
    if (quantity <= 0) {
      setItems(prev => prev.filter(item => item.product.id !== productId));
    } else {
      setItems(prev =>
        prev.map(item =>
          item.product.id === productId ? { ...item, quantity } : item
        )
      );
    }
  }, []);

  const removeFromCart = useCallback((productId) => {
    if (productId === FREE_GIFT.id) return;
    setItems(prev => prev.filter(item => item.product.id !== productId));
  }, []);

  return {
    items,
    subtotal,
    hasFreeGift,
    addToCart,
    updateQuantity,
    removeFromCart,
  };
}
