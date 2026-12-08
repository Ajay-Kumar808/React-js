

import React from 'react'
import Header from './Components/Header'
import {BrowserRouter as Router,Routes, Route} from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Service from './Pages/Service'
import Contact from './Pages/Contact'
import Gallary from './Pages/Gallary'

// import Footer from './Components/Footer'


const App = () => {

  
  return (
    <>
    {/* <Header/>  */}
    {/* <Home/>  */}
    {/* <Footer/> */}

     <Router>
    <Routes>

      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/services' element={<Service/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/gallary' element={<Gallary/>}/>
    </Routes>
   </Router>
    
   
    
    </>
  
  )
}

export default App
