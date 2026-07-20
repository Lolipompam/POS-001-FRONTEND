// ทดสอบตรรกะตะกร้า (รันด้วย node ล้วน ไม่ต้องพึ่ง React)
import { addItem, setQty, removeItem, cartTotal, cartCount, cartReducer, initialCart } from './cart.js';

let pass = 0, fail = 0;
const ok = (c, m) => (c ? (pass++, console.log('  ✅', m)) : (fail++, console.log('  ❌', m)));

const coffee = { id: 'p1', name: 'อเมริกาโน่', price: 45, image: '☕', stock: 3 };
const cake = { id: 'p8', name: 'บราวนี่', price: 55, image: '🍰', stock: 2 };

let cart = initialCart;
cart = addItem(cart, coffee);
ok(cart.length === 1 && cart[0].qty === 1, 'เพิ่มสินค้าใหม่ลงตะกร้า');

cart = addItem(cart, coffee);
ok(cart[0].qty === 2, 'เพิ่มสินค้าเดิม → เพิ่มจำนวน');

cart = addItem(cart, coffee); // qty=3 = stock
cart = addItem(cart, coffee); // ควรไม่เกิน stock
ok(cart[0].qty === 3, 'ไม่ให้เพิ่มเกินสต็อก (max 3)');

cart = addItem(cart, cake);
ok(cart.length === 2 && cartCount(cart) === 4, 'เพิ่มสินค้าคนละชนิด, นับจำนวนรวม = 4');

ok(cartTotal(cart) === 45 * 3 + 55 * 1, `ยอดรวมถูกต้อง = ${cartTotal(cart)}`);

cart = setQty(cart, 'p1', 1);
ok(cart.find((i) => i.id === 'p1').qty === 1, 'ปรับจำนวนเป็น 1');

cart = setQty(cart, 'p1', 999);
ok(cart.find((i) => i.id === 'p1').qty === 3, 'ปรับจำนวนเกินสต็อกถูก clamp ที่ 3');

cart = setQty(cart, 'p1', 0);
ok(!cart.find((i) => i.id === 'p1'), 'ปรับจำนวนเป็น 0 = ลบออกจากตะกร้า');

cart = removeItem(cart, 'p8');
ok(cart.length === 0, 'ลบสินค้าออกหมด ตะกร้าว่าง');

// ทดสอบ reducer
let r = cartReducer([], { type: 'ADD', product: coffee });
r = cartReducer(r, { type: 'ADD', product: coffee });
r = cartReducer(r, { type: 'CLEAR' });
ok(r.length === 0, 'reducer: ADD แล้ว CLEAR ได้ตะกร้าว่าง');

console.log(`\nผลลัพธ์ cart logic: ผ่าน ${pass} / ล้มเหลว ${fail}`);
process.exit(fail === 0 ? 0 : 1);
