import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { useProducts } from './ProductContext.jsx';

const CartContext = createContext(null);
const storageKey = 'dashora-cart-v1';

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    return Object.fromEntries(
      Object.entries(saved).filter(([id, quantity]) =>
        typeof id === 'string' &&
        Number.isInteger(quantity) &&
        quantity > 0,
      ),
    );
  } catch (error) {
    console.warn('Could not read the saved Dashora cart. Starting with an empty cart.', error);
    return {};
  }
}

function reducer(cart, action) {
  switch (action.type) {
    case 'add':
      return { ...cart, [action.id]: (cart[action.id] || 0) + 1 };
    case 'increment':
      return { ...cart, [action.id]: (cart[action.id] || 0) + 1 };
    case 'decrement': {
      const quantity = (cart[action.id] || 0) - 1;
      if (quantity <= 0) {
        const next = { ...cart };
        delete next[action.id];
        return next;
      }
      return { ...cart, [action.id]: quantity };
    }
    case 'remove': {
      const next = { ...cart };
      delete next[action.id];
      return next;
    }
    case 'clear':
      return {};
    default:
      return cart;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(reducer, undefined, readCart);
  const { products } = useProducts();

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(cart));
    } catch (error) {
      console.error('Could not save the Dashora cart to local storage.', error);
    }
  }, [cart]);

  const value = useMemo(() => {
    const items = Object.entries(cart)
      .map(([id, quantity]) => {
        const product = products.find((item) => item.id === id);
        return product ? { ...product, quantity } : null;
      })
      .filter(Boolean);
    const itemCount = items.reduce((total, item) => total + item.quantity, 0);
    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
    const deliveryFee = subtotal === 0 || subtotal >= 299 ? 0 : 25;

    return {
      items,
      itemCount,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      addItem: (id) => {
        const product = products.find((item) => item.id === id);
        if (product && product.stock > (cart[id] || 0)) dispatch({ type: 'add', id });
      },
      increment: (id) => {
        const product = products.find((item) => item.id === id);
        if (product && product.stock > (cart[id] || 0)) dispatch({ type: 'increment', id });
      },
      decrement: (id) => dispatch({ type: 'decrement', id }),
      removeItem: (id) => dispatch({ type: 'remove', id }),
      clearCart: () => dispatch({ type: 'clear' }),
    };
  }, [cart, products]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used inside CartProvider.');
  }
  return context;
}
