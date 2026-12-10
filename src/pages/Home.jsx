import { useMemo, useState } from 'react';
import { ArrowRight, SearchX } from 'lucide-react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero.jsx';
import CategorySection from '../components/CategorySection.jsx';
import ProductCard from '../components/ProductCard.jsx';
import PromoBanner from '../components/PromoBanner.jsx';
import { categories } from '../data/catalog.js';
import { useCart } from '../context/CartContext.jsx';
import { useProducts } from '../context/ProductContext.jsx';

export default function Home({ search, onSearch }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { items, addItem, increment, decrement } = useCart();
  const { products, loading, error } = useProducts();
  const quantities = Object.fromEntries(items.map((item) => [item.id, item.quantity]));
  const visibleProducts = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return products.filter((product) => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const categoryName = categories.find((category) => category.id === product.category)?.name || product.category.replace('-', ' ');
      const matchesSearch = !query || product.name.toLocaleLowerCase().includes(query) || categoryName.toLocaleLowerCase().includes(query) || product.detail.toLocaleLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [products, search, selectedCategory]);

  function chooseCategory(category) {
    setSelectedCategory(category);
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function clearFilters() {
    onSearch('');
    setSelectedCategory('all');
  }

  return (
    <main>
      <Hero />
      <CategorySection selected={selectedCategory} onSelect={chooseCategory} />
      <PromoBanner />
      <section className="product-section page-width" id="shop">
        <div className="section-heading products-heading">
          <div><span className="eyebrow section-eyebrow">{search ? 'A GOOD MATCH, WE HOPE' : 'THE NEIGHBOURHOOD FAVOURITES'}</span><h2>{search ? 'Search results' : 'Popular near you'}<span className="product-count">{visibleProducts.length.toString().padStart(2, '0')}</span></h2></div>
          <p>Everyday essentials, picked with care<br />and at your door in a dash.</p>
        </div>
        {loading ? (
          <p className="api-state" role="status">Loading the latest catalogue…</p>
        ) : error ? (
          <p className="api-state form-error" role="alert">Could not load products: {error}. Start the Dashora API and refresh.</p>
        ) : visibleProducts.length > 0 ? (
          <motion.div className="product-grid" layout>
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                quantity={quantities[product.id] || 0}
                onAdd={() => addItem(product.id)}
                onIncrement={() => increment(product.id)}
                onDecrement={() => decrement(product.id)}
              />
            ))}
          </motion.div>
        ) : (
          <div className="empty-results"><SearchX size={27} /><h3>No good finds just yet</h3><p>Try a different product or category. Something lovely is always nearby.</p><button className="button button-dark" type="button" onClick={clearFilters}>Clear filters <ArrowRight size={16} /></button></div>
        )}
      </section>
      <section className="trust-strip page-width">
        <div><span>01</span><strong>Picked fresh</strong><small>Good things, sourced daily</small></div><i />
        <div><span>02</span><strong>At your door in 10</strong><small>Because waiting is overrated</small></div><i />
        <div><span>03</span><strong>Made for your 'hood</strong><small>Your local favourites, always</small></div>
      </section>
    </main>
  );
}
