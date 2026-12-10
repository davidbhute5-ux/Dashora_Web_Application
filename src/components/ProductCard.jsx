import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Plus } from 'lucide-react';
import { productImageUrl } from '../data/catalog.js';
import { formatCurrency } from '../utils/formatCurrency.js';

export default function ProductCard({ product, quantity, onAdd, onIncrement, onDecrement }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <motion.article className="product-card" layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.24 }}>
      <div className="product-image-wrap">
        {!imageFailed ? (
          <img className="product-image" src={productImageUrl(product.image)} alt={product.name} loading="lazy" onError={() => setImageFailed(true)} />
        ) : (
          <div className="product-image-fallback" aria-label={product.name}>{product.emoji}</div>
        )}
        {product.originalPrice && <span className="discount-tag">{Math.round((1 - product.price / product.originalPrice) * 100)}% off</span>}
        <span className="product-time">10 min</span>
      </div>
      <div className="product-details">
        <h3>{product.name}</h3>
        <p>{product.detail}</p>
        <div className="product-buy-row">
          <div className="product-prices"><strong>{formatCurrency(product.price)}</strong>{product.originalPrice && <del>{formatCurrency(product.originalPrice)}</del>}</div>
          {quantity > 0 ? (
            <div className="quantity-control" aria-label={`${quantity} ${product.name} in cart`}>
              <button type="button" aria-label={`Remove one ${product.name}`} onClick={onDecrement}>−</button><span>{quantity}</span>              <button type="button" aria-label={`Add one ${product.name}`} onClick={onIncrement} disabled={quantity >= product.stock}>+</button>
            </div>
          ) : (
            <button type="button" className="add-button" onClick={onAdd} disabled={product.stock === 0} aria-label={product.stock === 0 ? `${product.name} is out of stock` : `Add ${product.name} to cart`}><Plus size={15} /> {product.stock === 0 ? 'Sold out' : 'Add'}</button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
