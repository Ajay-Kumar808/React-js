import React from 'react'
import './CSS/Header.css'

const Header = () => {
  return (
    <nav className="navbar">

      <div className="logo">
       
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcfbX3ogMy0eijiZcvYLjC4sRBtRWp2Ps1BJCnG8IY4fOlFoqalgwt2ArY&s=10" alt="" />
      </div>

      <ul class="nav-links">
        
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/services">Services</a></li>
        <li><a href="/contact">Contact</a></li>
        <li><a href="/gallary">Gallary</a></li>
      </ul>

      <button className="login-btn">
        Login
      </button>

    </nav>
  )
}

export default Header
