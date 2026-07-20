import { useMemo, useState } from 'react';
import { useStock } from '../context/StockContext.jsx';
import { useCart } from '../context/CartContext.jsx';

// แสดงสินค้าเป็นการ์ด แยกหมวดหมู่ + กดเพื่อเพิ่มลงตะกร้า
export default function ProductGrid() {
  const { products, loading, error } = useStock();
  const { add } = useCart();
  const [category, setCategory] = useState('ทั้งหมด');

  const categories = useMemo(
    () => ['ทั้งหมด', ...Array.from(new Set(products.map((p) => p.category)))],
    [products]
  );
  const visible = category === 'ทั้งหมด' ? products : products.filter((p) => p.category === category);

  if (loading) return <section className="products"><p className="muted">กำลังโหลดสินค้า…</p></section>;
  if (error) return <section className="products"><div className="alert-error">{error}</div></section>;

  return (
    <section className="products">
      <div className="cat-tabs">
        {categories.map((c) => (
          <button key={c} className={`cat-tab ${c === category ? 'active' : ''}`} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {visible.map((p) => {
          const out = p.stock <= 0;
          return (
            <button
              key={p.id}
              className={`product-card ${out ? 'out' : ''}`}
              onClick={() => !out && add(p)}
              disabled={out}
            >
              <div className="product-emoji">{p.image}</div>
              <div className="product-name">{p.name}</div>
              <div className="product-price">฿{p.price}</div>
              <div className={`product-stock ${p.stock <= 5 ? 'low' : ''}`}>
                {out ? 'สินค้าหมด' : `คงเหลือ ${p.stock}`}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
