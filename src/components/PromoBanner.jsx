import { ArrowUpRight, Sparkles } from 'lucide-react';

export default function PromoBanner() {
  return (
    <section className="promo-banner page-width">
      <div className="promo-copy">
        <span className="promo-kicker"><Sparkles size={14} /> THE GOOD STUFF, RIGHT NOW</span>
        <h2>Fresh picks.<br /><em>Crazy quick</em> delivery.</h2>
        <p>Your next little joy is just a few taps away.</p>
        <a className="button button-dark" href="#shop">Find your favourites <ArrowUpRight size={16} /></a>
      </div>
      <div className="promo-visual" aria-hidden="true"><span className="promo-orbit orbit-a" /><span className="promo-orbit orbit-b" /><span className="promo-fruit fruit-a">🍋</span><span className="promo-fruit fruit-b">🍓</span><span className="promo-fruit fruit-c">🥑</span><span className="promo-fruit fruit-d">🫐</span><span className="promo-stamp">GOOD<br />MOOD<br /><b>ONLY</b></span></div>
      <div className="promo-corner">DAILY GOODS, BETTER DAYS ↗</div>
    </section>
  );
}
