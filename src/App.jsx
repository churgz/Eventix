import React from 'react';
import { useLocation } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import HomeHeader from './components/HomeHeader.jsx';
import RequireAuth from './components/RequireAuth.jsx';
import Events from './pages/Events.jsx';
import EventDetails from './pages/EventDetails.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import AdminSignup from './pages/AdminSignup.jsx';
import Support from './pages/Support.jsx';
import Contact from './pages/Contact.jsx';
import FAQ from './pages/FAQ.jsx';
import MyBookings from './pages/MyBookings.jsx';
import Favorites from './pages/Favorites.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import { CartProvider } from './lib/CartContext.jsx';
import { AuthProvider } from './lib/AuthContext.jsx';

function App() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  return (
    <AuthProvider>
      <CartProvider>
        {isHome ? <Navbar /> : <HomeHeader />}
        <Routes>
          <Route path="/" element={<Events />} />
          <Route path="/events" element={<Events />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<RequireAuth><Checkout /></RequireAuth>} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/admin-signup" element={<AdminSignup />} />
          <Route path="/support" element={<Support />} />
          <Route path="/support/contact" element={<Contact />} />
          <Route path="/support/faq" element={<FAQ />} />
          <Route path="/mybookings" element={<RequireAuth><MyBookings /></RequireAuth>} />
          <Route path="/favorites" element={<RequireAuth><Favorites /></RequireAuth>} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={<div className="max-w-3xl mx-auto p-6"><h1 className="text-3xl font-bold mb-4">Page not found</h1><p className="text-gray-700 mb-4">The page you’re looking for doesn’t exist.</p><a href="/" className="px-4 py-2 bg-blue-600 text-white rounded">Go Home</a></div>} />
        </Routes>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
