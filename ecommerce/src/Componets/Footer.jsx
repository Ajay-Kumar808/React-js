
import React from "react";
import { Link } from "react-router-dom";
import "./CSS/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-box">

          <h2>
            <span>Style</span>Kart
          </h2>

          <p>
            Your style, your choice.
            Discover the latest fashion
            at affordable prices.
          </p>

        </div>


        <div className="footer-box">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/gallary">Gallery</Link>
          <Link to="/contact">Contact</Link>

        </div>


        <div className="footer-box">

          <h3>Contact</h3>

          <p>📍 Lucknow, India</p>
          <p>📧 support@stylekart.com</p>
          <p>📞 +91 98765 43210</p>

        </div>


        <div className="footer-box">

          <h3>Follow Us</h3>

          <div className="social">
            <span>Facebook</span>
            <span>Instagram</span>
            <span>Twitter</span>
          </div>

        </div>

      </div>


      <div className="copyright">
        © 2026 StyleKart. All Rights Reserved.
      </div>

    </footer>
  );
};

export default Footer;