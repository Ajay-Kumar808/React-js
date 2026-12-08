
import React from 'react'
import Home from './Pages/Home'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Service from './Pages/Service'
import Login from './Pages/Login'

const App = () => {
  return (
    <>
   
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="service" element={<Service/>}/>
        <Route path="contact" element={<Contact/>}/>
        <Route path="login" element={<Login/>}/>
       
      </Routes>
    </Router>
    </>
  )
}

export default App
