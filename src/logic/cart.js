// ตรรกะตะกร้าสินค้า (pure functions) — แยกออกมาเพื่อทดสอบได้ง่ายและใช้ซ้ำใน reducer
// cart item: { id, name, price, qty, image, stock }

export const initialCart = [];

// เพิ่มสินค้า (ถ้ามีอยู่แล้วเพิ่มจำนวน) — ไม่ให้เกิน stock
export function addItem(cart, product) {
  const existing = cart.find((i) => i.id === product.id);
  if (existing) {
    if (existing.qty >= product.stock) return cart; // เกินสต็อก ไม่เพิ่ม
    return cart.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
  }
  if (product.stock <= 0) return cart;
  return [...cart, { id: product.id, name: product.name, price: product.price, image: product.image, stock: product.stock, qty: 1 }];
}

// เปลี่ยนจำนวน (clamp ระหว่าง 0..stock); qty 0 = ลบออก
export function setQty(cart, id, qty) {
  const clamped = Math.max(0, Math.floor(qty));
  return cart
    .map((i) => (i.id === id ? { ...i, qty: Math.min(clamped, i.stock) } : i))
    .filter((i) => i.qty > 0);
}

export function removeItem(cart, id) {
  return cart.filter((i) => i.id !== id);
}

export function clearCart() {
  return [];
}

// ยอดรวม
export function cartTotal(cart) {
  return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}

// จำนวนชิ้นทั้งหมด
export function cartCount(cart) {
  return cart.reduce((sum, i) => sum + i.qty, 0);
}

// reducer สำหรับ useReducer ในฝั่ง React
export function cartReducer(cart, action) {
  switch (action.type) {
    case 'ADD': return addItem(cart, action.product);
    case 'SET_QTY': return setQty(cart, action.id, action.qty);
    case 'REMOVE': return removeItem(cart, action.id);
    case 'CLEAR': return clearCart();
    default: return cart;
  }
}
