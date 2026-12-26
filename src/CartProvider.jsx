import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();
import React from "react";

export default function CartProvider({ children }) {
  const [cart, setCart] = useState(
    () => JSON.parse(localStorage.getItem("cart")) || [],
  );
  function addToCart(product) {
    setCart(
      cart.find((item) => item.id == product.id) ? cart : [...cart, product],
    );
  }
  function deleteProduct(product){
    setCart(cart.filter((item)=>item.id!==product.id))
  }
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);
  return (
    <CartContext.Provider value={{ addToCart, cart,deleteProduct }}>
      {children}
    </CartContext.Provider>
  );
}
