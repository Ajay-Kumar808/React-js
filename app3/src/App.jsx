
import React from 'react'
import MyButton from './Components/MyButton'
import Header from './Components/Header'
import Home from './Pages/Home'



const App = () => {
  function handleClick(){
    alert("hello")
  }

  function handleClick1(){
    alert("hello1")
  }

  function handleClick2(){
    alert("hello2")
  
}
  return (
   <>
   <Home/>
   <h1>app page</h1>
  <MyButton text="click" ved={handleClick}/>
  <MyButton text="click1" ved={handleClick1}/>
  <MyButton text="click2" ved={handleClick2}/>
   </>
  )
}

export default App
