async function request(path, { adminKey, ...options } = {}) {
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (adminKey) headers.Authorization = `Bearer ${adminKey}`;
  const response = await fetch(path, { ...options, headers });
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.error || `Request failed (${response.status}).`);
  return payload;
}

export const api = {
  products: () => request('/api/products'),
  createProduct: (product, adminKey) => request('/api/products', {
    method: 'POST',
    adminKey,
    body: JSON.stringify(product),
  }),
  updateProduct: (id, product, adminKey) => request(`/api/products/${encodeURIComponent(id)}`, {
    method: 'PUT',
    adminKey,
    body: JSON.stringify(product),
  }),
  deleteProduct: (id, adminKey) => request(`/api/products/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    adminKey,
  }),
  orders: (adminKey) => request('/api/orders', { adminKey }),
  createOrder: (order) => request('/api/orders', {
    method: 'POST',
    body: JSON.stringify(order),
  }),
  updateOrderStatus: (id, status, adminKey) => request(`/api/orders/${encodeURIComponent(id)}/status`, {
    method: 'PATCH',
    adminKey,
    body: JSON.stringify({ status }),
  }),
};
