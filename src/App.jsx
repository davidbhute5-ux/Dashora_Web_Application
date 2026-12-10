import { useState } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import AuthPage from './pages/AuthPage.jsx';
import Home from './pages/Home.jsx';
import Checkout from './pages/Checkout.jsx';
import OrderConfirmation from './pages/OrderConfirmation.jsx';
import Profile from './pages/Profile.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import { useAuth } from './context/AuthContext.jsx';
import { useCart } from './context/CartContext.jsx';

function RequireAuthentication() {
  const { user } = useAuth();
  const location = useLocation();

  return user
    ? <Outlet />
    : <Navigate to="/signin" replace state={{ from: location }} />;
}

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState('');
  const { itemCount } = useCart();
  const { user } = useAuth();

  return (
    <>
      <Header
        itemCount={itemCount}
        onCartClick={() => setCartOpen(true)}
        search={search}
        onSearch={setSearch}
        user={user}
      />
      <Routes>
        <Route path="/" element={<Home search={search} onSearch={setSearch} />} />
        <Route path="/signin" element={<AuthPage mode="signin" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route element={<RequireAuthentication />}>
          <Route path="/profile" element={<Profile />} />
        </Route>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="*" element={<Home search={search} onSearch={setSearch} />} />
      </Routes>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
