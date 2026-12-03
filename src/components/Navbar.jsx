
import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars } from "react-icons/fa";

import "../styles/Navbar.css";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  function toggleMenu() {
    setMenuOpen(!menuOpen);
  }

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        <h2>
          <span>CRISPY </span> BURGER
        </h2>

        <p>FRESH • CRISPY • DELICIOUS</p>
      </div>

      {/* Navigation Links */}
      <div className={menuOpen ? "nav-links active" : "nav-links"}>

        <Link to="/" onClick={closeMenu}>Home</Link>

        <Link to="/menu" onClick={closeMenu}>Menu</Link>

        <Link to="/about" onClick={closeMenu}>About</Link>

        <Link to="/gallery" onClick={closeMenu}>Gallery</Link>

        <Link to="/contact" onClick={closeMenu}>Contact</Link>

      </div>

      {/* Order Button */}
      <Link to="/menu" className="nav-button">
        Order Now
      </Link>

      {/* Mobile Menu Button */}
      <button className="menu-icon" onClick={toggleMenu}>
        <FaBars />
      </button>

    </nav>
  );
}

export default Navbar;
