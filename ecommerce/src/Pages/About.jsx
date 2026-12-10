
import React from "react";
import "./CSS/About.css";

const About = () => {
  return (
    <div className="about-page">

      <div className="about-heading">
        <h1>About StyleKart</h1>
        <p>Discover fashion. Express yourself.</p>
      </div>

      <div className="about-container">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
            alt="Store"
          />
        </div>

        <div className="about-content">

          <h2>Who We Are</h2>

          <p>
            StyleKart is a modern fashion e-commerce store
            where you can discover stylish and high-quality
            products at affordable prices.
          </p>

          <p>
            Our goal is to make online shopping simple,
            convenient and enjoyable for everyone.
          </p>

          <button>Explore Products</button>

        </div>

      </div>


      <div className="stats">

        <div>
          <h2>500+</h2>
          <p>Products</p>
        </div>

        <div>
          <h2>10K+</h2>
          <p>Happy Customers</p>
        </div>

        <div>
          <h2>24/7</h2>
          <p>Customer Support</p>
        </div>

      </div>

    </div>
  );
};

export default About;