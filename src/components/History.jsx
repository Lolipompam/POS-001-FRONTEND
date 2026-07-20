import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../api.js';

const paymentLabel = { cash: '💵 เงินสด', card: '💳 บัตรเครดิต', promptpay: '📱 พร้อมเพย์' };

// ประวัติการขาย — ดึงรายการ order ทั้งหมดจาก backend
export default function History({ onBack }) {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getOrders(token)
      .then((data) => setOrders([...data.orders].reverse()))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [token]);

  return (
    <div className="history">
      <div className="history-head">
        <h2>ประวัติการขาย</h2>
        <button className="btn-ghost" onClick={onBack}>← กลับหน้าขาย</button>
      </div>

      {loading && <p className="muted">กำลังโหลด...</p>}
      {error && <p className="alert-error">{error}</p>}
      {!loading && !error && orders.length === 0 && <p className="muted">ยังไม่มีรายการขาย</p>}

      <div className="history-list">
        {orders.map((o) => (
          <div className="history-card" key={o.id}>
            <div className="history-card-head">
              <span className="history-id">{o.id}</span>
              <span className="muted">{new Date(o.createdAt).toLocaleString('th-TH')}</span>
            </div>
            <div className="history-card-meta">
              <span>พนักงาน: {o.cashier.name}</span>
              <span>{paymentLabel[o.payment.method] || o.payment.method}</span>
            </div>
            <div className="history-items">
              {o.items.map((i) => (
                <div className="receipt-line" key={i.id}>
                  <span>{i.name} × {i.qty}</span>
                  <span>฿{i.subtotal}</span>
                </div>
              ))}
            </div>
            <div className="history-card-footer">
              <span className="muted">Transaction: {o.payment.transactionId}</span>
              <span className="history-total">฿{o.total}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
