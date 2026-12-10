
import React from 'react'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'

import Login from './Pages/Login'
import Dashboard from './Pages/Dashboard'
import Products from './Pages/Products'
import Order from './Pages/Order'
import Users from './Pages/Users'
import Contact from './Pages/Contact'

const App = () => {
  return (
   <>
   <Router>
  <Routes>
  
    <Route path='/' element={<Login/>}/>
    <Route path='/dashboards' element={<Dashboard/>}/>
    <Route path='/users' element={<Users/>}/>
    <Route path='/products' element={<Products/>}/>
    <Route path='/orders' element={<Order/>}/>
    <Route path='/contacts' element={<Contact/>}/>
  </Routes>
   </Router>
   </>
  )
}

export default App
