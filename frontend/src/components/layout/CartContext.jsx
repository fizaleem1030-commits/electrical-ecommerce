// src/context/CartContext.jsx (Path check karein aapki image ke mutabiq)
import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  // Quantity Update Karne Ka Function
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return; // 1 se kam nahi hone dega
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeFromCart = (productId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  };

 // src/context/CartContext.jsx

const addToCart = (product) => {
  setCartItems((prevItems) => {
    // 1. Check karein ke kya product pehle se cart mein hai?
    const isItemInCart = prevItems.find((item) => item.id === product.id);

    if (isItemInCart) {
      // 2. Agar hai, toh sirf uski quantity increase karein
      return prevItems.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + (product.quantity || 1) }
          : item
      );
    }

    // 3. Agar nahi hai, toh naya product add karein
    return [...prevItems, { ...product, quantity: product.quantity || 1 }];
  });
  
  // Cart panel ko open karein
  setIsCartOpen(true);
};

  return (
    <CartContext.Provider value={{ 
      cartItems, isCartOpen, openCart, closeCart, 
      addToCart, removeFromCart, updateQuantity 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);