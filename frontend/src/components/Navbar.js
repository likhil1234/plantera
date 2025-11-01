import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const { getCartCount } = useCart();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          🌿 Plantera
        </Link>
        
        <ul className="nav-menu">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/products">Products</Link></li>
          <li><Link to="/contact">Contact</Link></li> 
          
          {isAuthenticated ? (
            <>
              <li><Link to="/profile">Profile</Link></li>
              {/* Show Staff Dashboard button only if user role is 'staff' */}
              {user && user.role === 'staff' && (
                <li><Link to="/staff/dashboard">Staff Dashboard</Link></li>
              )}
              {isAdmin && <li><Link to="/admin">Admin</Link></li>}
              <li>
                <button onClick={logout} className="logout-button">
                  Logout
                </button>
              </li>
            </>
          ) : (
            <li><Link to="/login">Login/Register</Link></li>
          )}
          
          <li>
            <Link to="/cart" className="cart-link">
              🛒 Cart
              {getCartCount() > 0 && (
                <span className="cart-badge">{getCartCount()}</span>
              )}
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
