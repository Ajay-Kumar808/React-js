
import React from 'react'
// import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import Login from './Pagess/Login'
import About from './Pagess/About'


const App = () => {
  return (
   <>
<Router>
  <Routes>
    <Route path="/" element={<Login/>}/>
    <Route path="/about" element={<About/>}/>
  </Routes>
</Router>
   </>
  )
}

export default App
