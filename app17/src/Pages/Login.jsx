// import React from 'react'
import { useState } from 'react'
import './CSS/Login.css'
import {useNavigate} from 'react-router-dom'

const Login = () => {

  const [name,setName] = useState("")
  const [password,setPassword] = useState("")

  const correctname = "ajay"
  const correctpassword = '12345'

  const navigate = useNavigate()

function demo(){
  if(correctname == name && correctpassword == password)
     navigate('/about')
}

  return (
    <>
    <div id="login">
      
     <h1>Login</h1>
     <input type="text" name="" id="" placeholder='Enter your neme' onChange={(e)=>setName(e.target.value)}/>
     <input type="password" name="" id="" placeholder='Enter your password' onChange={(e)=>setPassword(e.target.value)}/>
     <button type='submit' onClick={demo}>Login</button>

    </div>
    </>
  )
}

export default Login
