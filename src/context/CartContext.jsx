// ระบบตะกร้าสินค้า — ใช้ useReducer กับตรรกะ pure จาก logic/cart.js
import { createContext, useContext, useReducer, useMemo } from 'react';
import { cartReducer, cartTotal, cartCount } from '../logic/cart.js';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);

  const value = useMemo(
    () => ({
      cart,
      total: cartTotal(cart),
      count: cartCount(cart),
      add: (product) => dispatch({ type: 'ADD', product }),
      setQty: (id, qty) => dispatch({ type: 'SET_QTY', id, qty }),
      remove: (id) => dispatch({ type: 'REMOVE', id }),
      clear: () => dispatch({ type: 'CLEAR' }),
    }),
    [cart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart ต้องอยู่ภายใน <CartProvider>');
  return ctx;
};
