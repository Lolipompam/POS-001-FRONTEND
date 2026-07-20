import { useAuth } from '../context/AuthContext.jsx';

// แถบด้านบน: ชื่อผู้ใช้, แต้มสมาชิก, ปุ่มดูประวัติการขาย, ปุ่มออกจากระบบ
export default function Header({ onShowHistory }) {
  const { user, logout } = useAuth();
  return (
    <header className="header">
      <div className="header-brand">🛒 POS ระบบขายหน้าร้าน</div>
      <div className="header-user">
        <div className="user-info">
          <span className="user-name">{user.name}</span>
          <span className="user-points">⭐ {user.points} แต้ม</span>
        </div>
        <button className="btn-ghost" onClick={onShowHistory}>📜 ประวัติการขาย</button>
        <button className="btn-ghost" onClick={logout}>ออกจากระบบ</button>
      </div>
    </header>
  );
}
