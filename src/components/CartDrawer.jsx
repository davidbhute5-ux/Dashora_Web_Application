import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { formatCurrency } from '../utils/formatCurrency.js';
import { productImageUrl } from '../data/catalog.js';
import { useState } from 'react';

export default function CartDrawer({ open, onClose }) {
  const { items, itemCount, subtotal, deliveryFee, total, increment, decrement, removeItem } = useCart();
  const [failedImages, setFailedImages] = useState({});

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button className="drawer-backdrop" aria-label="Close cart" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Your shopping cart" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 280 }}>
            <div className="drawer-header"><div><span className="eyebrow section-eyebrow">YOUR LITTLE HAUL</span><h2>Your cart <span>({itemCount})</span></h2></div><button className="close-button" type="button" onClick={onClose} aria-label="Close cart"><X size={20} /></button></div>
            {items.length === 0 ? (
              <div className="empty-cart"><span className="empty-cart-icon"><ShoppingBag size={28} /></span><h3>Your bag's taking a breather</h3><p>Fill it with something lovely. Your favourites are just around the corner.</p><button className="button button-lime" type="button" onClick={onClose}>Explore the shop <ArrowRight size={16} /></button></div>
            ) : (
              <>
                <div className="free-delivery-note">{subtotal >= 299 ? '✨ You unlocked free delivery!' : `Add ${formatCurrency(299 - subtotal)} more for free delivery`}</div>
                <div className="cart-items">
                  {items.map((item) => (
                    <div className="cart-item" key={item.id}>
                      {failedImages[item.id] ? <div className="cart-item-fallback">{item.emoji}</div> : <img src={productImageUrl(item.image)} alt="" onError={() => setFailedImages((failed) => ({ ...failed, [item.id]: true }))} />}
                      <div className="cart-item-info"><strong>{item.name}</strong><small>{item.detail}</small><b>{formatCurrency(item.price * item.quantity)}</b></div>
                      <div className="cart-item-actions"><div className="quantity-control"><button type="button" aria-label={`Remove one ${item.name}`} onClick={() => decrement(item.id)}><Minus size={13} /></button><span>{item.quantity}</span><button type="button" aria-label={`Add one ${item.name}`} onClick={() => increment(item.id)}><Plus size={13} /></button></div><button className="remove-item" type="button" aria-label={`Remove ${item.name}`} onClick={() => removeItem(item.id)}><Trash2 size={15} /></button></div>
                    </div>
                  ))}
                </div>
                <div className="drawer-summary"><div><span>Subtotal</span><b>{formatCurrency(subtotal)}</b></div><div><span>Delivery</span><b>{deliveryFee === 0 ? 'FREE' : formatCurrency(deliveryFee)}</b></div><div className="summary-total"><span>Total</span><b>{formatCurrency(total)}</b></div><Link className="button button-lime checkout-link" to="/checkout" onClick={onClose}>Continue to checkout <ArrowRight size={17} /></Link><p className="demo-caption">Demo checkout · No payment required</p></div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
