import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css'; 
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import HomePage from './Pages/Home.js';
import Profile from './Pages/Profile';
import AuthModal from './Pages/AuthModal';
import ProductListing from './Components/ProductList';
import { CartProvider } from './Services/CartContext';
import CartPage from './Components/Cart';
import CheckoutPage from './Components/Checkout';
import { Navbar } from './Components/Navbar';
import Main from './Pages/Main1.js';
import Products from './Pages/ProductPage.js';
import CategoryPage from './Pages/CategoriesPage.js';
import Dashboard from './Pages/DashBoardPage.js';
import Footer from './Components/Footer.js';
import AdminPanel from './Components/AdminPanel.js';
import OrdersPage from './Pages/OrdersPage.js';
import UserOrdersPage from './Pages/UserOrdersPage.js';

import './Unique.css';

const AppContent = ({
  isLoggedIn,
  openModal,
  handleLogout,
  showModal,
  modalType,
  handleLogin,
  userRole,
  authToken,
  closeModal // ✅ New prop to close modal
}) => {
  const location = useLocation();
  const showFooter = location.pathname === "/" || location.pathname === "/main";

  return (
    <>
      <Navbar 
        isLoggedIn={isLoggedIn}
        onLoginClick={() => openModal('login')}
        onSignupClick={() => openModal('signup')}
        onCartClick={() => openModal('cart')}
        onLogout={handleLogout}
        userRole={userRole} 
      />

      <div style={{ paddingTop: '70px' }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductListing />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/main" element={<Main />} />
          <Route path="/dashBoard" element={<Dashboard />} />
          <Route path="/category/:categoryName" element={<CategoryPage />} />
          <Route path="/product/:productId" element={<Products />} />
          <Route path="/admin" element={<AdminPanel token={authToken} />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/UserOrders" element={<UserOrdersPage />} />

        </Routes>
      </div>

      <AuthModal
        show={showModal}
        type={modalType}
        onClose={closeModal} // ✅ Properly close modal
        onLoginSuccess={handleLogin}
      />

      {showFooter && <Footer />}
    </>
  );
};

const Unique = () => {
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [authToken, setAuthToken] = useState(null);

  const openModal = (type) => {
    setModalType(type);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const handleLogin = (token, role) => {
    setIsLoggedIn(true);
    setUserRole(role);
    setAuthToken(token);
    localStorage.setItem('token', token);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setAuthToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  // Auto-login if token & user data exist in localStorage
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (storedToken && storedUser) {
      setIsLoggedIn(true);
      setUserRole(storedUser.role);
      setAuthToken(storedToken);
    }
  }, []);

  return (
    <Router>
      <CartProvider>
        <AppContent
          isLoggedIn={isLoggedIn}
          openModal={openModal}
          closeModal={closeModal} // ✅ pass close function
          handleLogout={handleLogout}
          showModal={showModal}
          modalType={modalType}
          handleLogin={handleLogin}
          userRole={userRole}
          authToken={authToken}
        />
      </CartProvider>
    </Router>
  );
};

export default Unique;
