// Navbar.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import logo from '../Assets/Images/unique-logo.png';

export const Navbar = ({ isLoggedIn, onLoginClick, onSignupClick, onLogout, userRole }) => {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
      <div className="container">
        <Link className="navbar-brand" to={userRole === 'admin' ? '/admin' : '/'}>
          <img src={logo} alt="logo" style={{ height: 80, width: 100 }} />
        </Link>

        <div className="collapse navbar-collapse justify-content-end">
          <ul className="navbar-nav">

            {/* Logged-in users */}
            {isLoggedIn ? (
              <>
                {userRole === 'admin' ? (
                  // Admin navigation items
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/admin">
                        <i className="bi bi-gear-fill me-1"></i> Admin Panel
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/orders">
                        <i className="bi bi-bag-check-fill me-1"></i> Orders
                      </Link>
                    </li>
                  </>
                ) : (
                  // Regular user navigation items
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/">
                        <i className="bi bi-house-fill me-1"></i> Home
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/products">
                        <i className="bi bi-grid-fill me-1"></i> Products
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="btn btn-warning mx-1 nav-link" to="/cart">
                        <i className="bi bi-cart4 me-1"></i> Cart
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/profile">
                        <i className="bi bi-person-circle me-1"></i> Profile
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/UserOrders">
                        <i className="bi bi-bag-check-fill me-1"></i> Orders
                      </Link>
                    </li>
                  </>
                )}

                {/* Logout button */}
                <li className="nav-item">
                  <button
                    className="btn btn-outline-light mx-1 nav-link"
                    onClick={() => setShowLogoutModal(true)}
                  >
                    <i className="bi bi-box-arrow-right me-1"></i> Logout
                  </button>
                </li>
              </>
            ) : (
              // Guest (not logged in)
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/">
                    <i className="bi bi-house-fill me-1"></i> Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/products">
                    <i className="bi bi-grid-fill me-1"></i> Products
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-warning mx-1 nav-link" to="/cart">
                    <i className="bi bi-cart4 me-1"></i> Cart
                  </Link>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline-light mx-1" onClick={onLoginClick}>
                    <i className="bi bi-box-arrow-in-right me-1"></i> Login
                  </button>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline-light mx-1" onClick={onSignupClick}>
                    <i className="bi bi-person-plus-fill me-1"></i> Sign Up
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      <div
        className={`modal fade ${showLogoutModal ? 'show d-block' : ''}`}
        tabIndex="-1"
        role="dialog"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
      >
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Confirm Logout</h5>
              <button
                type="button"
                className="btn-close"
                onClick={() => setShowLogoutModal(false)}
              ></button>
            </div>
            <div className="modal-body">
              <p>Are you sure you want to logout?</p>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowLogoutModal(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => {
                  onLogout();
                  setShowLogoutModal(false);
                  navigate('/');
                }}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
