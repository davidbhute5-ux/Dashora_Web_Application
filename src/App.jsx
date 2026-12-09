import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import Home from './pages/Home.jsx';
import Checkout from './pages/Checkout.jsx';
import OrderConfirmation from './pages/OrderConfirmation.jsx';
import { useCart } from './context/CartContext.jsx';

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState('');
  const { itemCount } = useCart();

  return (
    <>
      <Header
        itemCount={itemCount}
        onCartClick={() => setCartOpen(true)}
        search={search}
        onSearch={setSearch}
      />
      <Routes>
        <Route path="/" element={<Home search={search} onSearch={setSearch} />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="*" element={<Home search={search} onSearch={setSearch} />} />
      </Routes>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
