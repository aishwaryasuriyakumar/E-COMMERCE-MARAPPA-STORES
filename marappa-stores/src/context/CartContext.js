import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");

  const showMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 2500);
  };

  const addToCart = (product, weight, price) => {
    const exists = cart.find(
      (item) => item.id === product.id && item.weight === weight
    );

    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === product.id && item.weight === weight
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
      showMessage("An item has been added  to your cart successfully");
    } else {
      setCart([...cart, { ...product, weight, price, qty: 1 }]);
      showMessage("An item has been added  to your cart successfully");
    }
  };

  const decreaseQty = (id, weight) => {
    const item = cart.find((i) => i.id === id && i.weight === weight);

    setCart(
      cart
        .map((i) =>
          i.id === id && i.weight === weight
            ? { ...i, qty: i.qty - 1 }
            : i
        )
        .filter((i) => i.qty > 0)
    );

    if (item && item.qty === 1)
      showMessage("An item has been removed from your cart");
    else showMessage("An item has been removed from your cart");
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, decreaseQty, message }}>
      {children}
    </CartContext.Provider>
  );
};
