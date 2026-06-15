import { useState } from "react";
import {
  FaHeart,
  FaShoppingCart,
  FaUser,
  FaBars,
  FaTimes,
  FaMoon,
  FaSun,
} from "react-icons/fa";
import "./Navbar.css";

function Navbar({ cartCount = 0, wishlistCount = 0 }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark-theme");
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <h2>ShopKart</h2>
      </div>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li><a href="/">Home</a></li>
        <li><a href="/shop">Shop</a></li>
        <li><a href="/categories">Categories</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>

      {/* <div className="nav-right">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search products..."
          />
        </div> */}

        <button
          className="theme-btn"
          onClick={toggleTheme}
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

        <div className="icon-container">
          <FaHeart className="icon" />
          <span>{wishlistCount}</span>
        </div>

        <div className="icon-container">
          <FaShoppingCart className="icon" />
          <span>{cartCount}</span>
        </div>

        <button className="login-btn">
          <FaUser />
          Login
        </button>

        <div
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      
    </nav>
  );
}

export default Navbar;