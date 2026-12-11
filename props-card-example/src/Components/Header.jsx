import React from 'react'
import './CSS/Header.css'
import { IoSearch } from "react-icons/io5";
import { IoPersonOutline } from "react-icons/io5";
import { CiHeart } from "react-icons/ci";
import { BsCart2 } from "react-icons/bs";
import {Link} from 'react-router-dom'

 




const Header = () => {
  return (
   <>
   <div className="header-top-outer">
    <div className="header-icon">Shop <span className='header-meta'>Mate</span></div>
    <div className='header-home-page'>
        <ul>
            <li>Home</li>
            <li>Shop</li>
            <li>Categories</li>
            <li>New Arrivals</li>
            <li>Deats</li>
    <li><Link  to="/login">Login</Link></li>
           
        </ul>
    </div>
    <div className="header-search">
        <input 
        type="text" 
         className='header-search-box'
          placeholder='Search product' 
            />
<IoSearch className="search-icon" />
        
    </div>
    <div className="header-shop-box">
        <div className="header-login-btn"><IoPersonOutline size={25} />
</div>
        <div className="header-hard-btn"><CiHeart size={25} />
</div>
        <div className="header-card-btb"><BsCart2 size={25} />
</div>
    </div>
   </div>
  
    
    <div className="header-main-navbar-outer">
        <div className="haader-main-name">All Products</div>
        <div className="header-main-search-box">
            <IoSearch className="search-icon1" />

            <input type="text" placeholder='Search for product Categories' className='header-main-search' />

        </div>
        <div className="header-main-btn">
            Sort by : 
            <select>
                <option value="">featured</option>
                <option value="">Apple</option>
                <option value="">Mango</option>
            </select>
        </div>
    </div>
    
<div className='aj'>
            <div className="header-product-cart">
                <div className="header-product-image">
                    <img src="image.jpeg" alt="" />
                </div>
                <p>Elegant Handbag</p>
                <span>1,999</span>
                <div className="header-add-to-card">
                   <BsCart2 size={22} /> &ensp; Add to Cart
                </div>
            </div>
            <div className="header-product-cart">
                <div className="header-product-image">
                    <img src="image.jpeg" alt="" />
                </div>
                <p>Elegant Handbag</p>
                <span>1,999</span>
                <div className="header-add-to-card">
                   <BsCart2 size={22} /> &ensp; Add to Cart
                </div>
            </div>
            <div className="header-product-cart">
                <div className="header-product-image">
                    <img src="image.jpeg" alt="" />
                </div>
                <p>Elegant Handbag</p>
                <span>1,999</span>
                <div className="header-add-to-card">
                   <BsCart2 size={22} /> &ensp; Add to Cart
                </div>
            </div>
            <div className="header-product-cart">
                <div className="header-product-image">
                    <img src="image.jpeg" alt="" />
                </div>
                <p>Elegant Handbag</p>
                <span>1,999</span>
                <div className="header-add-to-card">
                   <BsCart2 size={22} /> &ensp; Add to Cart
                </div>
            </div>
            <div className="header-product-cart">
                <div className="header-product-image">
                    <img src="image.jpeg" alt="" />
                </div>
                <p>Elegant Handbag</p>
                <span>1,999</span>
                <div className="header-add-to-card">
                   <BsCart2 size={22} /> &ensp; Add to Cart
                </div>
            </div>
            <div className="header-product-cart">
                <div className="header-product-image">
                    <img src="image.jpeg" alt="" />
                </div>
                <p>Elegant Handbag</p>
                <span>1,999</span>
                <div className="header-add-to-card">
                   <BsCart2 size={22} /> &ensp; Add to Cart
                </div>
            </div>
            <div className="header-product-cart">
                <div className="header-product-image">
                    <img src="image.jpeg" alt="" />
                </div>
                <p>Elegant Handbag</p>
                <span>1,999</span>
                <div className="header-add-to-card">
                   <BsCart2 size={22} /> &ensp; Add to Cart
                </div>
            </div>
            <div className="header-product-cart">
                <div className="header-product-image">
                    <img src="image.jpeg" alt="" />
                </div>
                <p>Elegant Handbag</p>
                <span>1,999</span>
                <div className="header-add-to-card">
                   <BsCart2 size={22} /> &ensp; Add to Cart
                </div>
            </div>
    </div>
  

   </>
  )
}

export default Header
