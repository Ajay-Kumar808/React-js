
import React from "react";
import MyCard from "../Componets/MyCard";
import "./CSS/Home.css";

const Home = () => {

  const products = [
    {
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
      title: "Premium T-Shirt",
      price: "799"
    },
    {
      image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600",
      title: "Denim Jeans",
      price: "1299"
    },
    {
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
      title: "Running Shoes",
      price: "1899"
    },
    {
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
      title: "Smart Watch",
      price: "2499"
    }
  ];

  return (
    <div>

      {/* Hero Section */}

      <section className="hero">

        <div className="hero-content">
          <p>NEW COLLECTION 2026</p>

          <h1>
            Upgrade Your
            <span> Style</span>
          </h1>

          <p className="hero-text">
            Discover the latest fashion trends
            at amazing prices.
          </p>

          <button>Shop Now</button>
        </div>

      </section>


      {/* Categories */}

      <section className="categories">

        <h2>Featured Categories</h2>

        <p className="section-text">
          Explore our popular categories
        </p>

        <div className="category-container">

          <div className="category">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600"
              alt="Women"
            />
            <h3>Women Fashion</h3>
          </div>

          <div className="category">
            <img
              src="https://images.unsplash.com/photo-1516826957135-700dedea698c?w=600"
              alt="Men"
            />
            <h3>Men Fashion</h3>
          </div>

          <div className="category">
            <img
              src="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600"
              alt="Shoes"
            />
            <h3>Shoes</h3>
          </div>

          <div className="category">
            <img
              src="https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?w=600"
              alt="Accessories"
            />
            <h3>Accessories</h3>
          </div>

        </div>

      </section>


      {/* Products */}

      <section className="products">

        <h2>Latest Products</h2>

        <p className="section-text">
          Check out our latest collection
        </p>

        <div className="product-container">

          {products.map((item, index) => (
            <MyCard
              key={index}
              image={item.image}
              title={item.title}
              price={item.price}
            />
          ))}

        </div>

      </section>

    </div>
  );
};

export default Home;