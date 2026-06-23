// src/components/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';
import '../../assets/css/navbar.css';
import logo from '../../assets/images/logo/logo1.png'; // Adjust path as needed

const Navbar = () => {
  return (
    <>
      <nav className="navbar">
        <div className="nav-left">
          <div className="logo_section">
            <img src={logo} alt="Logo" className="logo" />
            <span className="brand-text">Farmer World</span>
          </div>
          <div className="nav-search">
            <form className="search-form">
              <input type="text" name="q" placeholder="Search..." required />
              <button type="submit">
                <i className="fas fa-search"></i>
              </button>
            </form>
          </div>
        </div>

        <div className="nav_right">
          <div>
            <select id="language-select" name="language">
              <option value="#">Language</option>
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="ta">Tamil</option>
            </select>
          </div>
          <div>
            <Link to="/logout" className="login_btn">Logout</Link>
          </div>
        </div>
      </nav>

      <div className="list_menu">
        <ul className="menu">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/crop">Crop Guide</Link></li>
          <li><Link to="/market_price">Market Price</Link></li>
          <li><Link to="/buy_sell">Buy & Sell</Link></li>
          <li><Link to="/farming_videos">Farming Videos</Link></li>
          <li><Link to="/govt">Government Schemas</Link></li>
          <li><Link to="/weather">Weather</Link></li>
          <li><Link to="/news">News</Link></li>
          <li><Link to="/command">Community Commands</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;
