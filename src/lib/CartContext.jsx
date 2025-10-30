import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';

const CartContext = createContext(null);

const initialState = {
  items: [], // { id, title, price, qty }
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'INIT': {
      return action.payload || initialState;
    }
    case 'ADD': {
      const { id, title, price } = action.payload;
      const existing = state.items.find((i) => i.id === id);
      let nextItems;
      if (existing) {
        nextItems = state.items.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i));
      } else {
        nextItems = [...state.items, { id, title, price, qty: 1 }];
      }
      return { ...state, items: nextItems };
    }
    case 'REMOVE': {
      const id = action.payload;
      const nextItems = state.items.filter((i) => i.id !== id);
      return { ...state, items: nextItems };
    }
    case 'UPDATE_QTY': {
      const { id, qty } = action.payload;
      const nextItems = state.items
        .map((i) => (i.id === id ? { ...i, qty } : i))
        .filter((i) => i.qty > 0);
      return { ...state, items: nextItems };
    }
    case 'CLEAR': {
      return { ...state, items: [] };
    }
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('evenTix_cart');
      if (raw) {
        const parsed = JSON.parse(raw);
        dispatch({ type: 'INIT', payload: parsed });
      }
    } catch (_) {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('evenTix_cart', JSON.stringify(state));
    } catch (_) {
      // ignore
    }
  }, [state]);

  const total = useMemo(() => state.items.reduce((sum, i) => sum + i.price * i.qty, 0), [state.items]);

  const value = useMemo(
    () => ({
      items: state.items,
      total,
      add: (event) => dispatch({ type: 'ADD', payload: event }),
      remove: (id) => dispatch({ type: 'REMOVE', payload: id }),
      updateQty: (id, qty) => dispatch({ type: 'UPDATE_QTY', payload: { id, qty } }),
      clear: () => dispatch({ type: 'CLEAR' }),
    }),
    [state.items, total]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}