import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Clock3, MapPin, Search, ShoppingBag, UserRound, X } from 'lucide-react';

function BrandMark() {
  return (
    <Link className="brand" to="/" aria-label="Dashora home">
      <span className="brand-symbol" aria-hidden="true">D</span>
      <span className="brand-word">dashora<span>.</span></span>
    </Link>
  );
}

export { BrandMark };

export default function Header({ itemCount, onCartClick, search, onSearch, user }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  function handleSearch(value) {
    onSearch(value);
    if (location.pathname !== '/') navigate('/');
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <BrandMark />
        <div className="delivery-location">
          <span className="location-icon"><MapPin size={17} /></span>
          <span className="location-copy"><small>Delivering to</small><strong>Indiranagar, Bengaluru</strong></span>
        </div>
        <label className={`search-box ${searchOpen ? 'search-box-open' : ''}`}>
          <Search size={19} aria-hidden="true" />
          <input
            type="search"
            placeholder="Search milk, apples, snacks..."
            aria-label="Search products"
            value={search}
            onChange={(event) => handleSearch(event.target.value)}
          />
          {search && <button className="clear-search" type="button" aria-label="Clear search" onClick={() => handleSearch('')}><X size={15} /></button>}
        </label>
        <div className="header-actions">
          <div className="delivery-speed"><Clock3 size={17} /><span><b>10 min</b><small>delivery</small></span></div>
          <button className="icon-button mobile-search-button" type="button" aria-label={searchOpen ? 'Close search' : 'Open search'} onClick={() => setSearchOpen((open) => !open)}><Search size={21} /></button>
          <Link
            className="profile-button"
            to={user ? '/profile' : '/signin'}
            aria-label={user ? `Open ${user.name}'s profile` : 'Sign in or create an account'}
            title={user ? 'Your profile' : 'Sign in'}
          >
            {user ? user.name.charAt(0).toUpperCase() : <UserRound size={19} />}
          </Link>
          <button className="cart-button" type="button" onClick={onCartClick} aria-label={`Open cart, ${itemCount} items`}>
            <ShoppingBag size={19} /><span className="cart-button-label">Cart</span>
            {itemCount > 0 && <span className="cart-count">{itemCount > 99 ? '99+' : itemCount}</span>}
          </button>
        </div>
      </div>
      {searchOpen && (
        <div className="mobile-search-wrap">
          <label className="search-box">
            <Search size={18} aria-hidden="true" />
            <input type="search" placeholder="Search products..." aria-label="Search products" value={search} onChange={(event) => handleSearch(event.target.value)} />
            {search && <button className="clear-search" type="button" aria-label="Clear search" onClick={() => handleSearch('')}><X size={15} /></button>}
          </label>
        </div>
      )}
    </header>
  );
}
