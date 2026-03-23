import { createContext, useContext, useState, useCallback } from "react";

const CartContext = createContext(undefined);

const FREE_DELIVERY_THRESHOLD = 999;
const DELIVERY_CHARGE = 40;

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);

  const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
  const discount = 0;
  const deliveryCharges =
    subtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : items.length > 0
      ? DELIVERY_CHARGE
      : 0;

  const total = subtotal - discount + deliveryCharges;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = useCallback((product, quantity = 1, variant) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.product._id === product._id &&
          item.variantId === (variant && variant._id)
      );

      if (existingIndex >= 0) {
        const updated = [...prev];
        const newQuantity = updated[existingIndex].quantity + quantity;

        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQuantity,
          subtotal: (variant?.price || product.price) * newQuantity,
        };

        return updated;
      }

      const price = (variant && variant.price) || product.price;

      const newItem = {
        _id: `${product._id}-${variant?._id || "default"}-${Date.now()}`,
        product,
        variantId: variant ? variant._id : undefined,
        quantity,
        price,
        subtotal: price * quantity,
      };

      return [...prev, newItem];
    });
  }, []);

  const removeFromCart = useCallback((itemId) => {
    setItems((prev) => prev.filter((item) => item._id !== itemId));
  }, []);

  const updateQuantity = useCallback(
    (itemId, quantity) => {
      if (quantity <= 0) {
        removeFromCart(itemId);
        return;
      }

      setItems((prev) =>
        prev.map((item) =>
          item._id === itemId
            ? { ...item, quantity, subtotal: item.price * quantity }
            : item
        )
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const isInCart = useCallback(
    (productId) => items.some((item) => item.product._id === productId),
    [items]
  );

  const getItemQuantity = useCallback(
    (productId) => {
      const item = items.find((i) => i.product._id === productId);
      return item ? item.quantity : 0;
    },
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        discount,
        deliveryCharges,
        total,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isInCart,
        getItemQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
};