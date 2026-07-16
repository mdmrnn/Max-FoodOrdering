import { createContext, useState } from "react";

const CartContext = createContext({
  cart: [],
  addToCart: () => {},
  removeFromCart: () => {},
});

export function CartContextProvider({ children }) {
  const [cart, setCart] = useState([]);

  function addToCart(meal) {
    setCart((prev) => {
      const existingItem = prev.find((item) => item.id === meal.id);

      if (existingItem) {
        return prev.map((item) =>
          item.id === meal.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...prev, { id: meal.id, quantity: 1 }];
    });
  }

  function removeFromCart(mealId) {
    setCart((prev) => {
      return prev
        .map((item) =>
          item.id === mealId ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0);
    });
  }
  const value = {
    cart,
    setCart,
    addToCart,
    removeFromCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export default CartContext;
