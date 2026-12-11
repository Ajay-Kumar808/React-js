
import React from 'react'
// import MyCard from '../../props/src/Components/MyCard'

import MyCard from './Components/MyCard'

const App = () => {
  let data = [

    {id:1, price:20, image:"/Image/image5.jpeg"},
    {id:2, price:40, image:"/Image/image4.jpg"},
    
  ]
  return (
   <>
  <MyCard data={data}/>
   </>
  )
      
}

export default App
