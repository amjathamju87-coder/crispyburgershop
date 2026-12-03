import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

import "../styles/Footer.css";

function Footer() {

  return (
    <footer className="footer">

      <h2>BURGER<span>BLAST</span></h2>

      <p>Fresh Taste. Happy Moments.</p>

      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/about">About</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="social-icons">
        <FaInstagram />
        <FaFacebook />
        <FaTwitter />
      </div>

     

    </footer>
  );
}

export default Footer;