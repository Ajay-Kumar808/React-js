
import React from "react";
import { Link } from "react-router-dom";
import "./CSS/Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        <span>Style</span>Kart
      </div>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/gallary">Gallery</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <div className="header-icons">
        <span>🔍</span>
        <span>🛒</span>
      </div>
    </header>
  );
};

export default Header;