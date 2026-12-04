
import { Link } from "react-router-dom";

import {
  FaFacebookF,
  FaInstagram,
  FaMapMarkerAlt,
  FaTwitter
} from "react-icons/fa";

import "../styles/Footer.css";

function Footer() {

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand */}

        <div className="footer-brand">

          <h2>
            CRISPY <span>BURGER</span>
          </h2>
          
          <p className="footer-location">
            <FaMapMarkerAlt/>
            Tamil Nadu, India
          </p>

          <p>
            Fresh Taste. Happy Moments.
            Enjoy delicious burgers made with
            fresh ingredients and love.
          </p>

          <div className="social-icons">

            <a href="#" aria-label="Facebook">
              <FaFacebookF />
            </a>

            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>

            <a href="#" aria-label="Twitter">
              <FaTwitter />
            </a>

          </div>

        </div>

        {/* Quick Links */}

        <div className="footer-links">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/menu">Our Menu</Link>
          <Link to="/about">About Us</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact">Contact</Link>

        </div>

        {/* Opening Hours */}

        <div className="footer-hours">

          <h3>Opening Hours</h3>

          <p>Monday - Sunday</p>

          <h4>10:00 AM - 10:00 PM</h4>

          <p className="footer-note">
            We are ready to serve you!
          </p>

        </div>

      </div>
      
      {/* Bottom Footer */}

      <div className="footer-bottom">
        <p>Good Food. Great Taste. Happy Moments.</p>
        <p>Made Fresh, Served with Love.</p>
      </div>

    </footer>
  );
}

export default Footer;
