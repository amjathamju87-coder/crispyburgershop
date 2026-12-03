
import {
  FaPhone,
  FaEnvelope,
  FaLocationDot,
  FaClock
} from "react-icons/fa6";

import "../styles/Contact.css";

function Contact() {

  return (
    <section className="contact-section">

      {/* Heading */}

      <div className="contact-heading">
        <p>CONTACT US</p>

        <h1>
          Get In <span>Touch</span>
        </h1>

        <p>
          Have a question? We are always ready
          to serve you with delicious burgers.
        </p>
      </div>

      {/* Contact Container */}

      <div className="contact-container">

        {/* Contact Information */}

        <div className="contact-info">

          <p className="contact-subtitle">
            CONTACT INFORMATION
          </p>

          <h2>Let's Talk About Your Cravings!</h2>

          <p className="contact-text">
            Have questions about our menu or need help
            with your order? Get in touch with us.
            We would love to hear from you!
          </p>

          <div className="contact-item">
            <FaPhone />

            <div>
              <h3>Call Us</h3>
              <p>+91 9087971012</p>
            </div>
          </div>

          <div className="contact-item">
            <FaEnvelope />

            <div>
              <h3>Email Us</h3>
              <p>crispyburger@gmail.com</p>
            </div>
          </div>

          <div className="contact-item">
            <FaLocationDot />

            <div>
              <h3>Our Location</h3>
              <p>Tamil Nadu, India</p>
            </div>
          </div>

          <div className="contact-item">
            <FaClock />

            <div>
              <h3>Opening Hours</h3>
              <p>Everyday: 10 AM - 10 PM</p>
            </div>
          </div>

        </div>

        {/* Contact Form */}

        <form
          className="contact-form"
          onSubmit={(e) => e.preventDefault()}
        >

          <h2>Send Us a Message</h2>

          <p>
            Fill out the form below and we will
            get back to you soon.
          </p>

          <div className="input-group">

            <label>Your Name</label>

            <input
              type="text"
              placeholder="Enter your name"
              required
            />

          </div>

          <div className="input-group">

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              required
            />

          </div>

          <div className="input-group">

            <label>Phone Number</label>

            <input
              type="tel"
              placeholder="Enter your phone number"
            />

          </div>

          <div className="input-group">

            <label>Your Message</label>

            <textarea
              placeholder="Write your message here..."
              required
            ></textarea>

          </div>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;
