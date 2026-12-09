import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, BadgeCheck, Clock3 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <motion.div className="eyebrow hero-eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <span className="eyebrow-dot" /> GOOD THINGS, RIGHT AROUND THE CORNER
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.08 }}>
          Everything you need.<br />Before you even <em>wait.</em>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.16 }}>
          Your neighbourhood favourites, picked fresh and at your door in 10 minutes. That's the Dashora promise.
        </motion.p>
        <motion.div className="hero-cta-row" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.28 }}>
          <a className="button button-lime" href="#shop">Shop now <ArrowUpRight size={17} /></a>
          <a className="text-link" href="#categories"><span className="play-dot"><ArrowDown size={14} /></span> Explore the good stuff</a>
        </motion.div>
        <motion.div className="hero-proof" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
          <div className="proof-avatars" aria-hidden="true"><span>👩🏽</span><span>👨🏻</span><span>👩🏾</span><b>4.9</b></div>
          <span><strong>Loved by your neighbours</strong><small>Fresh finds, happy homes</small></span>
        </motion.div>
      </div>
      <div className="hero-art" aria-label="A colourful basket of fresh fruit and vegetables">
        <div className="hero-art-ring" />
        <div className="hero-art-sticker"><Clock3 size={15} /><span>At your door<br /><b>in 10 min</b></span></div>
        <div className="hero-main-photo">
          <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=85" alt="Fresh colourful produce in a market basket" />
        </div>
        <div className="floating-note note-fresh"><span>🌿</span><div><b>Picked today</b><small>Farm-fresh goodness</small></div></div>
        <div className="floating-note note-delivery"><span className="delivery-scooter">🛵</span><div><b>Lightning quick</b><small>Free delivery over ₹299</small></div></div>
        <div className="hero-sparkle sparkle-one">✳</div><div className="hero-sparkle sparkle-two">✦</div>
        <div className="hero-photo-caption"><BadgeCheck size={15} /> Freshness you can feel</div>
      </div>
      <div className="hero-bottom-note"><span>01</span> YOUR DAILY DOSE OF DELIGHT <i /> SCROLL TO EXPLORE</div>
    </section>
  );
}
