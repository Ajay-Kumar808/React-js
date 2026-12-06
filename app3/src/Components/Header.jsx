import React from 'react'
import './CSS/Header.css'
import {Link,NavLink} from 'react-router-dom'
const Header = () => {
  return (
    <nav className="navbar">

      <div className="logo">
       
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOUUINWDzbizx9t8IrZJrTqZRMbl_tKybr1w0jU9hMvA&s" alt="" />
      </div>

      <ul className="nav-links">
        <li><NavLink to="/"  className={({isActive})=> `item ${isActive? "active" :""}`}>Home</NavLink></li>
        <li><NavLink to="/about"  className={({isActive})=> `item ${isActive? "active" :""}`}>About</NavLink></li>
        <li><NavLink to="/service"  className={({isActive})=> `item ${isActive? "active" :""}`}>Services</NavLink></li>
        <li><NavLink to="/contact"  className={({isActive})=> `item ${isActive? "active" :""}`}>Contact</NavLink></li>
      </ul>

      <button className="login-btn">
        Login
      </button>

    </nav>
  )
}

export default Header
