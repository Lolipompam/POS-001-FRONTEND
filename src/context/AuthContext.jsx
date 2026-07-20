// ระบบสมาชิก (Authentication) — เก็บ token + user ผ่าน React Context
// หมายเหตุ: ใช้ in-memory state (ตาม guideline ของ artifact) — token อยู่ใน state เท่านั้น
import { createContext, useContext, useState, useCallback } from 'react';
import { api } from '../api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const login = useCallback(async (email, password) => {
    setLoading(true); setError('');
    try {
      const { token, user } = await api.login({ email, password });
      setToken(token); setUser(user);
      return true;
    } catch (e) { setError(e.message); return false; }
    finally { setLoading(false); }
  }, []);

  const register = useCallback(async (name, email, password) => {
    setLoading(true); setError('');
    try {
      const { token, user } = await api.register({ name, email, password });
      setToken(token); setUser(user);
      return true;
    } catch (e) { setError(e.message); return false; }
    finally { setLoading(false); }
  }, []);

  const logout = useCallback(() => { setToken(null); setUser(null); }, []);

  // อัปเดตแต้มสมาชิกหลังขายเสร็จ
  const updatePoints = useCallback((points) => {
    setUser((u) => (u ? { ...u, points } : u));
  }, []);

  return (
    <AuthContext.Provider value={{ token, user, loading, error, login, register, logout, updatePoints, setError }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth ต้องอยู่ภายใน <AuthProvider>');
  return ctx;
};
