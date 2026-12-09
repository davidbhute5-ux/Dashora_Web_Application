import { motion } from 'framer-motion';
import { categories } from '../data/catalog.js';

export default function CategorySection({ selected, onSelect }) {
  return (
    <section className="category-section page-width" id="categories">
      <div className="section-heading category-heading">
        <div><span className="eyebrow section-eyebrow">A LITTLE BIT OF EVERYTHING</span><h2>Shop by <em>mood.</em></h2></div>
        <button className={`category-reset ${selected === 'all' ? 'is-active' : ''}`} onClick={() => onSelect('all')} type="button">View all <span>↗</span></button>
      </div>
      <div className="category-grid">
        {categories.map((category, index) => (
          <motion.button
            key={category.id}
            className={`category-card ${category.tone} ${selected === category.id ? 'selected' : ''}`}
            onClick={() => onSelect(selected === category.id ? 'all' : category.id)}
            type="button"
            aria-pressed={selected === category.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: index * 0.04, duration: 0.35 }}
          >
            <span className="category-emoji">{category.emoji}</span>
            <span className="category-name">{category.name}</span>
            <span className="category-arrow">↗</span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
