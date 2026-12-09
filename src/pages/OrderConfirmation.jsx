import { ArrowRight, Check, Clock3, MapPin, PackageCheck } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { formatCurrency } from '../utils/formatCurrency.js';

export default function OrderConfirmation() {
  const { state } = useLocation();
  const order = state?.order;

  if (!order) {
    return (
      <main className="confirmation-page page-width">
        <span className="confirmation-icon"><PackageCheck size={34} /></span>
        <span className="eyebrow section-eyebrow">NOTHING TO TRACK JUST YET</span>
        <h1>Your next good thing<br />is <em>just around the corner.</em></h1>
        <p>This demo confirmation is only available right after placing a sample order.</p>
        <Link className="button button-dark" to="/">Back to the shop <ArrowRight size={16} /></Link>
      </main>
    );
  }

  return (
    <main className="confirmation-page page-width">
      <span className="confirmation-icon"><Check size={34} /></span>
      <span className="eyebrow section-eyebrow">A LITTLE JOY IS ON ITS WAY</span>
      <h1>That's a wrap,<br /><em>{order.name.split(' ')[0]}.</em></h1>
      <p>Your demo order has been placed. No payment or delivery has been initiated — this is just a little preview of Dashora.</p>
      <div className="confirmation-card">
        <div className="confirmation-order-meta"><div><span>DEMO ORDER</span><strong>{order.id}</strong></div><span className="demo-order-pill">DEMO ONLY</span></div>
        <div className="confirmation-delivery"><span><Clock3 size={19} /></span><div><strong>At your door in 10 minutes</strong><small>Estimated delivery · just for the demo</small></div></div>
        <div className="confirmation-address"><MapPin size={17} /><span>{order.address}</span></div>
        <div className="confirmation-purchased">{order.items.map((item) => <div className="confirmation-item" key={item.id}><span>{item.emoji} {item.name} <small>× {item.quantity}</small></span><b>{formatCurrency(item.price * item.quantity)}</b></div>)}</div>
        <div className="confirmation-total"><span>Total</span><strong>{formatCurrency(order.total)}</strong></div>
      </div>
      <Link className="button button-dark" to="/">Back to the shop <ArrowRight size={16} /></Link>
      <div className="confirmation-footnote"><PackageCheck size={15} /> Thanks for trying Dashora — your cart is ready for next time.</div>
    </main>
  );
}
