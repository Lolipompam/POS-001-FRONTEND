// การจัดการสต็อกสินค้า (State Management) — โหลดสินค้าจาก backend และอัปเดตสต็อกหลังขาย
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../api.js';

const StockContext = createContext(null);

export function StockProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const { products } = await api.getProducts();
      setProducts(products);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  // backend คืน products ล่าสุดหลังสร้างออเดอร์ → sync สต็อก
  const syncProducts = useCallback((next) => setProducts(next), []);

  return (
    <StockContext.Provider value={{ products, loading, error, reload: load, syncProducts }}>
      {children}
    </StockContext.Provider>
  );
}

export const useStock = () => {
  const ctx = useContext(StockContext);
  if (!ctx) throw new Error('useStock ต้องอยู่ภายใน <StockProvider>');
  return ctx;
};
