
import { useState } from "react";

import {
  FaPhone,
  FaEnvelope,
  FaLocationDot,
  FaClock
} from "react-icons/fa6";

import "../styles/Contact.css";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    message: ""
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const whatsappMessage = `
Hello CRISPY BURGER!

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Location: ${formData.location}

Message: ${formData.message}
    `;

    const whatsappURL = `https://wa.me/919087971012?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank");
  }

  return (
    <section className="contact-section">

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

      <div className="contact-container">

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

        <form
          className="contact-form"
          onSubmit={handleSubmit}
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
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Your Location</label>
            <input
              type="text"
              name="location"
              placeholder="Enter your location"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Your Message</label>
            <textarea
              name="message"
              placeholder="Write your message here..."
              value={formData.message}
              onChange={handleChange}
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
