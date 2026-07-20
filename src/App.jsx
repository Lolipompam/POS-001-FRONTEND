import { useState } from 'react';
import { useAuth } from './context/AuthContext.jsx';
import Login from './components/Login.jsx';
import Header from './components/Header.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import Cart from './components/Cart.jsx';
import History from './components/History.jsx';

// ควบคุม flow หลัก: ยังไม่ login → หน้า Login, login แล้ว → หน้า POS (หรือประวัติการขาย)
export default function App() {
  const { user } = useAuth();
  const [view, setView] = useState('pos'); // 'pos' | 'history'

  if (!user) return <Login />;

  return (
    <div className="app">
      <Header onShowHistory={() => setView('history')} />
      {view === 'history' ? (
        <History onBack={() => setView('pos')} />
      ) : (
        <main className="pos-layout">
          <ProductGrid />
          <Cart />
        </main>
      )}
    </div>
  );
}
