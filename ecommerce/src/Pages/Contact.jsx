
import React from "react";

const Contact = () => {
  return (
    <div className="contact-page">

      <div className="contact-heading">
        <h1>Contact Us</h1>
        <p>We would love to hear from you</p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <h2>Get In Touch</h2>

          <p>
            📍 Lucknow, Uttar Pradesh
          </p>

          <p>
            📧 support@stylekart.com
          </p>

          <p>
            📞 +91 98765 43210
          </p>

        </div>


        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <input
            type="text"
            placeholder="Subject"
          />

          <textarea
            placeholder="Your Message"
            rows="6"
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </div>
  );
};

export default Contact;