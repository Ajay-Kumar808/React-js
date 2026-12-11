
import React from 'react'
import Home from './Pages/Home'
import {BrowserRouter as Router,Routes, Route} from 'react-router-dom'
import Header from './Components/Header'
import Login from './Pages/Login'



const App = () => {
  return (
    <>
   
     <Router>
     <Header/>  
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/login' element={<Login/>}/>
    </Routes>
   </Router>
  
    </>
  )
}

export default App
