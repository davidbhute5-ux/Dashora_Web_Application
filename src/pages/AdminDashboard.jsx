import { useState } from 'react';
import { ArrowRight, Boxes, LogOut, PackageCheck, Plus, RefreshCw, Save, Trash2, X } from 'lucide-react';
import { categories } from '../data/catalog.js';
import { useProducts } from '../context/ProductContext.jsx';
import { api } from '../utils/api.js';
import { formatCurrency } from '../utils/formatCurrency.js';

const emptyProduct = {
  name: '',
  detail: '',
  category: categories[0].id,
  price: '',
  originalPrice: '',
  emoji: '🛒',
  image: '',
  stock: '0',
};

const nextOrderStatuses = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['packed', 'cancelled'],
  packed: ['delivered', 'cancelled'],
  delivered: [],
  cancelled: [],
};

export default function AdminDashboard() {
  const { products, refreshProducts } = useProducts();
  const [keyInput, setKeyInput] = useState('');
  const [adminKey, setAdminKey] = useState('');
  const [orders, setOrders] = useState([]);
  const [editingId, setEditingId] = useState('');
  const [form, setForm] = useState(emptyProduct);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  async function loadOrders(key) {
    const result = await api.orders(key);
    setOrders(result.orders);
  }

  async function signIn(event) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      await loadOrders(keyInput);
      setAdminKey(keyInput);
      setNotice('Admin access verified.');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  function signOut() {
    setAdminKey('');
    setKeyInput('');
    setOrders([]);
    setEditingId('');
    setForm(emptyProduct);
    setNotice('');
  }

  function editProduct(product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      detail: product.detail,
      category: product.category,
      price: String(product.price),
      originalPrice: product.originalPrice ? String(product.originalPrice) : '',
      emoji: product.emoji,
      image: product.image,
      stock: String(product.stock),
    });
    setError('');
  }

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function saveProduct(event) {
    event.preventDefault();
    setError('');
    setNotice('');
    setBusy(true);
    const product = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      ...(form.originalPrice ? { originalPrice: Number(form.originalPrice) } : {}),
    };
    if (!form.originalPrice) delete product.originalPrice;
    try {
      if (editingId) {
        await api.updateProduct(editingId, product, adminKey);
        setNotice('Product updated.');
      } else {
        await api.createProduct(product, adminKey);
        setNotice('Product added to the catalogue.');
      }
      setForm(emptyProduct);
      setEditingId('');
      await refreshProducts();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  async function deleteProduct(product) {
    if (!window.confirm(`Remove ${product.name} from the catalogue?`)) return;
    setError('');
    setNotice('');
    try {
      await api.deleteProduct(product.id, adminKey);
      setNotice(`${product.name} removed.`);
      await refreshProducts();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function changeOrderStatus(orderId, status) {
    setError('');
    setNotice('');
    try {
      await api.updateOrderStatus(orderId, status, adminKey);
      await loadOrders(adminKey);
      await refreshProducts();
      setNotice(`Order ${orderId} updated.`);
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function refreshDashboard() {
    setError('');
    try {
      await Promise.all([loadOrders(adminKey), refreshProducts()]);
      setNotice('Dashboard refreshed.');
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  if (!adminKey) {
    return (
      <main className="admin-page page-width">
        <section className="admin-login">
          <span className="admin-icon"><Boxes size={25} /></span>
          <span className="eyebrow section-eyebrow">DASHORA OPERATIONS</span>
          <h1>Admin <em>access.</em></h1>
          <p>Enter the local admin key to manage products, inventory, and demo orders.</p>
          <form onSubmit={signIn}>
            <label className="form-field">Admin key<input type="password" autoComplete="current-password" value={keyInput} onChange={(event) => setKeyInput(event.target.value)} required /></label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button button-dark" type="submit" disabled={busy}>{busy ? 'Checking…' : 'Open dashboard'} <ArrowRight size={16} /></button>
          </form>
          <small className="admin-demo-hint">Local demo default: <code>dashora-local-admin</code>. Set <code>DASHORA_ADMIN_KEY</code> to override it.</small>
        </section>
      </main>
    );
  }

  return (
    <main className="admin-page page-width">
      <div className="admin-heading">
        <div><span className="eyebrow section-eyebrow">DASHORA OPERATIONS</span><h1>Catalogue &amp; <em>orders.</em></h1><p>Keep product details, live stock, and demo orders in one place.</p></div>
        <div className="admin-actions">
          <button type="button" className="admin-secondary-button" onClick={refreshDashboard}><RefreshCw size={15} /> Refresh</button>
          <button type="button" className="admin-secondary-button" onClick={signOut}><LogOut size={15} /> Sign out</button>
        </div>
      </div>
      {error && <p className="form-error admin-message" role="alert">{error}</p>}
      {notice && <p className="admin-success admin-message" role="status">{notice}</p>}

      <section className="admin-section">
        <div className="admin-section-heading"><div><span className="eyebrow section-eyebrow">PRODUCTS &amp; INVENTORY</span><h2><Boxes size={20} /> Catalogue <span className="admin-count">{products.length}</span></h2></div></div>
        <div className="admin-catalogue-layout">
          <form className="admin-product-form" onSubmit={saveProduct}>
            <div className="admin-form-heading"><h3>{editingId ? 'Edit product' : 'Add a product'}</h3>{editingId && <button type="button" aria-label="Cancel editing" onClick={() => { setEditingId(''); setForm(emptyProduct); }}><X size={16} /></button>}</div>
            <label className="form-field">Product name<input name="name" value={form.name} onChange={updateField} maxLength="80" required /></label>
            <label className="form-field">Description<input name="detail" value={form.detail} onChange={updateField} maxLength="120" required /></label>
            <label className="form-field">Category<select name="category" value={form.category} onChange={updateField}>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label>
            <div className="admin-form-row">
              <label className="form-field">Price (₹)<input name="price" type="number" min="0.01" step="0.01" value={form.price} onChange={updateField} required /></label>
              <label className="form-field">Original price<input name="originalPrice" type="number" min="0.01" step="0.01" value={form.originalPrice} onChange={updateField} /></label>
            </div>
            <div className="admin-form-row">
              <label className="form-field">Stock<input name="stock" type="number" min="0" step="1" value={form.stock} onChange={updateField} required /></label>
              <label className="form-field">Emoji<input name="emoji" value={form.emoji} onChange={updateField} maxLength="8" required /></label>
            </div>
            <label className="form-field">Unsplash image ID<input name="image" value={form.image} onChange={updateField} placeholder="photo-..." required /></label>
            <button className="button button-dark" type="submit" disabled={busy}>{editingId ? <Save size={16} /> : <Plus size={16} />}{busy ? 'Saving…' : editingId ? 'Save changes' : 'Add product'}</button>
          </form>
          <div className="admin-product-list">
            {products.map((product) => (
              <article className="admin-product-row" key={product.id}>
                <span className="admin-product-emoji">{product.emoji}</span>
                <div className="admin-product-info"><strong>{product.name}</strong><small>{product.detail} · {formatCurrency(product.price)}</small></div>
                <span className={`stock-pill ${product.stock === 0 ? 'stock-empty' : product.stock < 6 ? 'stock-low' : ''}`}>{product.stock} in stock</span>
                <button className="admin-row-button" type="button" onClick={() => editProduct(product)} aria-label={`Edit ${product.name}`}>Edit</button>
                <button className="admin-row-button admin-delete-button" type="button" onClick={() => deleteProduct(product)} aria-label={`Delete ${product.name}`}><Trash2 size={15} /></button>
              </article>
            ))}
            {products.length === 0 && <p className="api-state">No catalogue products are available.</p>}
          </div>
        </div>
      </section>

      <section className="admin-section">
        <div className="admin-section-heading"><div><span className="eyebrow section-eyebrow">ORDER FULFILMENT</span><h2><PackageCheck size={20} /> Orders <span className="admin-count">{orders.length}</span></h2></div></div>
        <div className="admin-order-list">
          {orders.map((order) => (
            <article className="admin-order-card" key={order.id}>
              <div className="admin-order-top"><div><strong>{order.id}</strong><span>{new Date(order.createdAt).toLocaleString()}</span></div><b>{formatCurrency(order.total)}</b></div>
              <div className="admin-order-customer"><strong>{order.name}</strong><span>{order.phone}</span><span>{order.address}</span></div>
              <div className="admin-order-items">{order.items.map((item) => <span key={item.id}>{item.emoji} {item.name} × {item.quantity}</span>)}</div>
              <label className="admin-order-status">Status<select value={order.status} disabled={nextOrderStatuses[order.status].length === 0} onChange={(event) => changeOrderStatus(order.id, event.target.value)}><option value={order.status}>{order.status}</option>{nextOrderStatuses[order.status].map((status) => <option key={status} value={status}>{status}</option>)}</select></label>
            </article>
          ))}
          {orders.length === 0 && <p className="admin-empty">No orders yet. Customer checkouts will appear here.</p>}
        </div>
      </section>
    </main>
  );
}
