import React from 'react'
import './CSS/Header.css'

const Header = () => {
  return (
    <>
   <header className="header">

      <div className="logo">
        MESSO
      </div>

      <nav className="nav-links">
        <a href="/">Home</a>
        <a href="/men">Men</a>
        <a href="/women">Women</a>
        <a href="/kids">Kids</a>
        <a href="/deauty">Beauty</a>
      </nav>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search for products, brands and more"
        />
      </div>

      <div className="header-icons">
        <div>
          <span>👤</span>
          <p>Profile</p>
        </div>

        <div>
          <span>♡</span>
          <p>Wishlist</p>
        </div>

        <div>
          <span>🛍️</span>
          <p>Bag</p>
        </div>
      </div>

    </header>
  
    </>
  )
}

export default Header
