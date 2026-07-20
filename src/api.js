// API client — ห่อ fetch ให้แนบ token อัตโนมัติและจัดการ error
const BASE = import.meta.env.VITE_API_URL || ''; // ว่าง = ใช้ proxy ของ Vite (/api)

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = 'Bearer ' + token;
  const res = await fetch(BASE + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `เกิดข้อผิดพลาด (${res.status})`);
  return data;
}

export const api = {
  register: (payload) => request('/api/auth/register', { method: 'POST', body: payload }),
  login: (payload) => request('/api/auth/login', { method: 'POST', body: payload }),
  me: (token) => request('/api/auth/me', { token }),
  getProducts: () => request('/api/products'),
  createOrder: (items, paymentMethod, token) =>
    request('/api/orders', { method: 'POST', body: { items, paymentMethod }, token }),
  getOrders: (token) => request('/api/orders', { token }),
};
