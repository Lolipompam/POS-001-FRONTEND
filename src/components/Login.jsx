import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

// หน้าเข้าสู่ระบบ / สมัครสมาชิก
export default function Login() {
  const { login, register, loading, error, setError } = useAuth();
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (mode === 'login') await login(form.email, form.password);
    else await register(form.name, form.email, form.password);
  };

  const switchMode = () => {
    setError('');
    setMode((m) => (m === 'login' ? 'register' : 'login'));
  };

  return (
    <div className="login-wrap">
      <form className="login-card" onSubmit={submit}>
        <div className="login-logo">🛒</div>
        <h1>POS ระบบขายหน้าร้าน</h1>
        <p className="login-sub">{mode === 'login' ? 'เข้าสู่ระบบเพื่อเริ่มขาย' : 'สร้างบัญชีพนักงานใหม่'}</p>

        {mode === 'register' && (
          <label>
            ชื่อ-นามสกุล
            <input value={form.name} onChange={update('name')} placeholder="เช่น สมชาย ใจดี" required />
          </label>
        )}
        <label>
          อีเมล
          <input type="email" value={form.email} onChange={update('email')} placeholder="you@example.com" required />
        </label>
        <label>
          รหัสผ่าน
          <input type="password" value={form.password} onChange={update('password')} placeholder="อย่างน้อย 6 ตัวอักษร" required />
        </label>

        {error && <div className="alert-error">{error}</div>}

        <button className="btn-primary" type="submit" disabled={loading}>
          {loading ? 'กำลังดำเนินการ…' : mode === 'login' ? 'เข้าสู่ระบบ' : 'สมัครสมาชิก'}
        </button>

        <button type="button" className="btn-link" onClick={switchMode}>
          {mode === 'login' ? 'ยังไม่มีบัญชี? สมัครสมาชิก' : 'มีบัญชีอยู่แล้ว? เข้าสู่ระบบ'}
        </button>
      </form>
    </div>
  );
}
