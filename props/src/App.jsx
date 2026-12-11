
import React from 'react'
import MyButton from './Components/MyButton'
import MyCard from './Components/MyCard'

const App = () => {
  let name="ajay"
  let age=22
  return (
    <>
    <MyButton data={name}/> <br /><br />
    <MyCard info={name} age={age}/>
    </>
  )
}

export default App
