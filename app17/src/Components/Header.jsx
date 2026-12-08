import React from 'react'
import './CSS/Header.css'
import {Link, NavLink} from 'react-router-dom'

const Header = () => {
  return (
    <>
   <div id="box">
    <ul class="nav">
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        <li><NavLink to="/contact">Contact</NavLink></li>
        <li><NavLink to="/service">Servive</NavLink></li>
        <li><NavLink to="/login">Login</NavLink></li>
    </ul>
   </div>
    </>
  )
}

export default Header
