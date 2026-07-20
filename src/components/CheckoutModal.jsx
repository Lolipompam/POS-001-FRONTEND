import { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useStock } from '../context/StockContext.jsx';
import { api } from '../api.js';
import Receipt from './Receipt.jsx';

const METHODS = [
  { id: 'cash', label: 'เงินสด', icon: '💵' },
  { id: 'card', label: 'บัตรเครดิต', icon: '💳' },
  { id: 'promptpay', label: 'พร้อมเพย์', icon: '📱' },
];

// หน้าต่างชำระเงิน (mock payment) → เรียก backend สร้างออเดอร์ + ตัดสต็อก
export default function CheckoutModal({ onClose }) {
  const { cart, total, clear } = useCart();
  const { token, updatePoints } = useAuth();
  const { syncProducts } = useStock();

  const [method, setMethod] = useState('cash');
  const [status, setStatus] = useState('idle'); // idle | processing | done | error
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState(null);

  const pay = async () => {
    setStatus('processing'); setError('');
    try {
      const items = cart.map((i) => ({ id: i.id, qty: i.qty }));
      const { order, products, userPoints } = await api.createOrder(items, method, token);
      syncProducts(products);   // อัปเดตสต็อกจาก backend
      updatePoints(userPoints); // อัปเดตแต้มสมาชิก
      setReceipt(order);
      setStatus('done');
      clear();
    } catch (e) {
      setError(e.message);
      setStatus('error');
    }
  };

  return (
    <div className="modal-overlay" onClick={status === 'processing' ? undefined : onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {status === 'done' && receipt ? (
          <>
            <Receipt order={receipt} />
            <button className="btn-primary" onClick={onClose}>เสร็จสิ้น</button>
          </>
        ) : (
          <>
            <h2>ชำระเงิน</h2>
            <div className="checkout-total">
              <span>ยอดที่ต้องชำระ</span>
              <span className="big-amount">฿{total}</span>
            </div>

            <p className="field-label">เลือกวิธีชำระเงิน</p>
            <div className="method-grid">
              {METHODS.map((m) => (
                <button
                  key={m.id}
                  className={`method-card ${method === m.id ? 'active' : ''}`}
                  onClick={() => setMethod(m.id)}
                  disabled={status === 'processing'}
                >
                  <span className="method-icon">{m.icon}</span>
                  {m.label}
                </button>
              ))}
            </div>

            {method === 'promptpay' && (
              <div className="qr-box">
                <div className="qr-fake">▦ QR พร้อมเพย์ (จำลอง)</div>
                <p className="muted">สแกนเพื่อชำระ ฿{total}</p>
              </div>
            )}

            {error && <div className="alert-error">{error}</div>}

            <div className="modal-actions">
              <button className="btn-ghost" onClick={onClose} disabled={status === 'processing'}>ยกเลิก</button>
              <button className="btn-primary" onClick={pay} disabled={status === 'processing'}>
                {status === 'processing' ? 'กำลังประมวลผล…' : `ยืนยันชำระ ฿${total}`}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
