import React from 'react'
import './CSS/DashboardLayout.css'
import { IoClose } from "react-icons/io5";
import { RiAccountPinCircleFill } from "react-icons/ri";
import { IoIosArrowDown } from "react-icons/io";
import {NavLink} from 'react-router-dom'

const DashboardLayout = ({children}) => {
  const handleLoyout=()=>{
    alert("hello Logout")
  }
  return (
    <>
    <div class="dashboardLayout-outer">
    <div class="dashboardLayout-sidebar">
 <div class="sidebar-top">
  <div class="sidebar-logo">
    <h1>Dashboard</h1>
  </div>
 </div>

<div class="sidebar-menu">
  <ul>
    <li> <NavLink to='/dashboards' class={({isActive})=>`navLink ${isActive}?"active" : ""`}>Dashboard</NavLink></li>
    <li> <NavLink to='/products' class={({isActive})=>`navLink ${isActive}?"active" : ""`}>Product</NavLink></li>
    <li> <NavLink to='/orders' class={({isActive})=>`navLink ${isActive}?"active" : ""`}>Order</NavLink></li>
    <li> <NavLink to='/users' class={({isActive})=>`navLink ${isActive}?"active" : ""`}>User</NavLink></li>
    <li> <NavLink to='/contacts' class={({isActive})=>`navLink ${isActive}?"active" : ""`}>Contact</NavLink></li>
  </ul>
</div>
<div class="sidebar-bottom">
 <button onClick={handleLoyout}>Login</button>
</div>
    </div>

    <div class="dashboardLayout-main">
    <div class="dashboardLayout-header">
      <div class="header-first">
        <div class="sidebar-close-btn">
          <IoClose/>  
        </div>
        <h1>Welcome back admin</h1>
        </div>
     <div class="dashboardLayoutAdmin">
      <RiAccountPinCircleFill/>
      <span>Adimin</span>
      <IoIosArrowDown/>
     </div>
    </div>
    <div class="dashboardLayout-content">
      {children}
    </div>
    </div>
    </div>
    </>
  )
}

export default DashboardLayout
