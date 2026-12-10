

import React from 'react'
// import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import Login from './Pages/Login'
import Service from './Pages/Service'


const App = () => {
  return (
   <>
<Router>
  <Routes>
    <Route path="/" element={<Login/>}/>
    <Route path="/service" element={<Service/>}/>
  </Routes>
</Router>
   </>
  )
}

export default App
