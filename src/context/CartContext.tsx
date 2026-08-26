'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import type { CartItem, Cart } from '@/types/cart';
import type { Product, ProductVariant } from '@/types/product';
import { generateId, formatPrice } from '@/lib/utils';
import { SITE_CONFIG } from '@/constants/config';

interface CartContextType {
  cart: Cart;
  addToCart: (product: Product, quantity?: number, variants?: { [key: string]: ProductVariant }) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (productId: string) => boolean;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'luxecart-cart';

function calculateCart(items: CartItem[]): Cart {
  const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
  const discount = 0;
  const shippingFee = subtotal > SITE_CONFIG.freeShippingThreshold ? 0 : SITE_CONFIG.shippingFee;
  const total = subtotal - discount + shippingFee;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  return { items, subtotal, discount, shippingFee, total, itemCount };
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const toggleCart = useCallback(() => setIsCartOpen((prev) => !prev), []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) setItems(JSON.parse(saved));
    } catch {
      // ignore
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    }
  }, [items, isLoaded]);

  const addToCart = useCallback((product: Product, quantity = 1, variants?: { [key: string]: ProductVariant }) => {
    const price = product.discountPrice ?? product.price;

    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex >= 0) {
        const updated = [...prev];
        const newQty = updated[existingIndex].quantity + quantity;
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty,
          totalPrice: price * newQty,
        };
        return updated;
      }
      return [
        ...prev,
        {
          id: generateId(),
          product,
          quantity,
          selectedVariants: variants,
          totalPrice: price * quantity,
        },
      ];
    });

    toast.success('Added to cart');
  }, []);

  const removeFromCart = useCallback((itemId: string) => {
    setItems((prev) => prev.filter((i) => i.id !== itemId));
  }, []);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity < 1) {
      setItems((prev) => prev.filter((i) => i.id !== itemId));
      return;
    }
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== itemId) return item;
        const price = item.product.discountPrice ?? item.product.price;
        return { ...item, quantity, totalPrice: price * quantity };
      })
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    toast.success('Cart cleared');
  }, []);

  const isInCart = useCallback((productId: string) => items.some((i) => i.product.id === productId), [items]);

  const cart = calculateCart(items);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, isInCart, isCartOpen, openCart, closeCart, toggleCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextType {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}
