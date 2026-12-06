import React from 'react'
import {BrowserRouter as Router,Routes, Route} from 'react-router-dom'
import Men from './Pages/Men'
import Women from './Pages/Women'
import Kids from './Pages/Kids'
import Home from './Pages/Home'
import Footer from './Components/Footer'

const App = () => {
  return (
   
    <>
    {/* <Home/> */}
    {/* <Footer/> */}

     <Router>
    <Routes>

      <Route path='/' element={<Home/>}/>
      <Route path='/men' element={<Men/>}/>
      <Route path='/women' element={<Women/>}/>
      <Route path='/kids' element={<Kids/>}/>
     
    </Routes>
   </Router>
    </>
  )
}

export default App
