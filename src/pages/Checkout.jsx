import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, ShieldCheck } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { formatCurrency } from '../utils/formatCurrency.js';
import { api } from '../utils/api.js';
import { useProducts } from '../context/ProductContext.jsx';

export default function Checkout() {
  const { items, subtotal, deliveryFee, total, clearCart } = useCart();
  const { user } = useAuth();
  const { refreshProducts } = useProducts();
  const location = useLocation();
  const navigate = useNavigate();
  const [form, setForm] = useState(() => ({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
  }));
  const [error, setError] = useState('');
  const [placingOrder, setPlacingOrder] = useState(false);

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setError('');
  }

  async function placeOrder(event) {
    event.preventDefault();
    if (items.length === 0) {
      setError('Your cart is empty. Add a few favourites before checking out.');
      return;
    }
    if (form.name.trim().length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      setError('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (form.address.trim().length < 10) {
      setError('Please enter a complete delivery address (at least 10 characters).');
      return;
    }

    setPlacingOrder(true);
    try {
      const { order } = await api.createOrder({
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        items: items.map(({ id, quantity }) => ({ id, quantity })),
      });
      clearCart();
      await refreshProducts();
      navigate('/order-confirmation', { state: { order }, replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setPlacingOrder(false);
    }
  }

  return (
    <main className="checkout-page page-width">
      <Link to="/" className="back-link"><ArrowLeft size={16} /> Back to the good stuff</Link>
      <div className="checkout-title"><span className="eyebrow section-eyebrow">JUST ONE LAST LITTLE THING</span><h1>Make it <em>yours.</em></h1><p>Where should we bring all this goodness?</p>{!user && <Link className="checkout-auth-link" to="/signin" state={{ from: location }}>Sign in to prefill your details <ArrowRight size={14} /></Link>}</div>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={placeOrder} noValidate>
          <div className="form-section-title"><span>01</span><div><h2>Your details</h2><p>Only used for this demo order.</p></div></div>
          <label className="form-field">Full name<input name="name" autoComplete="name" placeholder="e.g. Aanya Sharma" value={form.name} onChange={updateField} required /></label>
          <label className="form-field">Mobile number<div className="phone-input"><span>🇮🇳 +91</span><input name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit number" value={form.phone} onChange={updateField} required /></div></label>
          <label className="form-field">Delivery address<textarea name="address" autoComplete="street-address" rows="3" placeholder="House / flat, street, landmark, area" value={form.address} onChange={updateField} required /></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="demo-payment-note"><ShieldCheck size={17} /><span><strong>Demo checkout, no payment needed</strong><small>This preview won't charge you or dispatch an order.</small></span></div>
          <button className="button button-lime place-order-button" type="submit" disabled={placingOrder}>{placingOrder ? 'Placing order…' : 'Place demo order'} <ArrowRight size={17} /></button>
        </form>
        <aside className="order-summary-card">
          <div className="summary-card-heading"><h2>Your little haul</h2><span>{items.reduce((sum, item) => sum + item.quantity, 0)} items</span></div>
          {items.length ? (
            <>
              <div className="checkout-items">{items.map((item) => <div key={item.id} className="checkout-item"><span className="checkout-emoji">{item.emoji}</span><span className="checkout-item-name"><strong>{item.name}</strong><small>{item.quantity} × {formatCurrency(item.price)}</small></span><b>{formatCurrency(item.price * item.quantity)}</b></div>)}</div>
              <div className="summary-lines"><div><span>Subtotal</span><b>{formatCurrency(subtotal)}</b></div><div><span>Delivery</span><b>{deliveryFee === 0 ? 'FREE' : formatCurrency(deliveryFee)}</b></div><div className="summary-total"><span>Total</span><b>{formatCurrency(total)}</b></div></div>
            </>
          ) : (
            <div className="checkout-empty"><span>🧺</span><p>Your cart is waiting for a few favourites.</p><Link to="/">Explore the shop <ArrowRight size={14} /></Link></div>
          )}
          <div className="delivery-estimate"><span><Clock3 size={17} /></span><div><strong>At your door in 10 minutes</strong><small>A little promise from Dashora</small></div><CheckCircle2 size={18} /></div>
        </aside>
      </div>
    </main>
  );
}
