


import React from 'react'
// import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import Login from './pages/Login'
import Gallary from './pages/Gallary'



const App = () => {
  return (
   <>
<Router>
  <Routes>
    <Route path="/" element={<Login/>}/>
    <Route path="/gallary" element={<Gallary/>}/>
  </Routes>
</Router>
   </>
  )
}

export default App
