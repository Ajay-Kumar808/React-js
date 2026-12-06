import React from 'react'
import './CSS/Footer.css'

const Footer = () => {
  return (
   <>
   <footer className="footer">

      <div className="footer-container">

        <div className="footer-box">
          <h3>ONLINE SHOPPING</h3>

          <a href="#">Men</a>
          <a href="#">Women</a>
          <a href="#">Kids</a>
          <a href="#">Home & Living</a>
          <a href="#">Beauty</a>
        </div>

        <div className="footer-box">
          <h3>USEFUL LINKS</h3>

          <a href="#">Contact Us</a>
          <a href="#">FAQ</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Privacy Policy</a>
        </div>

        <div className="footer-box">
          <h3>CONTACT</h3>

          <p>Email: support@messo.com</p>
          <p>Phone: +91 1234567890</p>
          <p>India</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 MESSO. All Rights Reserved.
      </div>

    </footer>
   </>
  )
}

export default Footer
