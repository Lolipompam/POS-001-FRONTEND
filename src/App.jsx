import { useAuth } from './context/AuthContext.jsx';
import Login from './components/Login.jsx';
import Header from './components/Header.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import Cart from './components/Cart.jsx';

// ควบคุม flow หลัก: ยังไม่ login → หน้า Login, login แล้ว → หน้า POS
export default function App() {
  const { user } = useAuth();

  if (!user) return <Login />;

  return (
    <div className="app">
      <Header />
      <main className="pos-layout">
        <ProductGrid />
        <Cart />
      </main>
    </div>
  );
}
