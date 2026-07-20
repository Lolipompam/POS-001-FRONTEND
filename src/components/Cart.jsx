import { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import CheckoutModal from './CheckoutModal.jsx';

// แผงตะกร้าด้านขวา: รายการ, ปรับจำนวน, ยอดรวม, ปุ่มชำระเงิน
export default function Cart() {
  const { cart, total, count, setQty, remove, clear } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <aside className="cart">
      <div className="cart-head">
        <h2>🧺 ตะกร้า</h2>
        {count > 0 && <button className="btn-link danger" onClick={clear}>ล้างตะกร้า</button>}
      </div>

      {cart.length === 0 ? (
        <div className="cart-empty">
          <div className="cart-empty-emoji">🛍️</div>
          <p>ยังไม่มีสินค้าในตะกร้า</p>
          <p className="muted">แตะสินค้าทางซ้ายเพื่อเพิ่ม</p>
        </div>
      ) : (
        <div className="cart-items">
          {cart.map((i) => (
            <div className="cart-item" key={i.id}>
              <div className="cart-item-emoji">{i.image}</div>
              <div className="cart-item-info">
                <div className="cart-item-name">{i.name}</div>
                <div className="cart-item-price">฿{i.price} × {i.qty} = ฿{i.price * i.qty}</div>
              </div>
              <div className="qty-control">
                <button onClick={() => setQty(i.id, i.qty - 1)}>−</button>
                <span>{i.qty}</span>
                <button onClick={() => setQty(i.id, i.qty + 1)} disabled={i.qty >= i.stock}>+</button>
              </div>
              <button className="cart-item-remove" onClick={() => remove(i.id)}>✕</button>
            </div>
          ))}
        </div>
      )}

      <div className="cart-footer">
        <div className="cart-total-row">
          <span>รวมทั้งหมด ({count} ชิ้น)</span>
          <span className="cart-total">฿{total}</span>
        </div>
        <button className="btn-primary btn-checkout" disabled={cart.length === 0} onClick={() => setCheckoutOpen(true)}>
          ชำระเงิน
        </button>
      </div>

      {checkoutOpen && <CheckoutModal onClose={() => setCheckoutOpen(false)} />}
    </aside>
  );
}
