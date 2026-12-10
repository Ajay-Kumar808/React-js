
import React from "react";
import "./CSS/MyCard.css";

const MyCard = ({ image, title, price }) => {
  return (
    <div className="product-card">

      <div className="product-image">
        <img src={image} alt={title} />
      </div>

      <div className="product-content">
        <h3>{title}</h3>

        <div className="stars">
          ★★★★★
        </div>

        <p className="price">₹{price}</p>

        <button>Add to Cart</button>
      </div>

    </div>
  );
};

export default MyCard;