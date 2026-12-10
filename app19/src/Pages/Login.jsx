
import React, { useState } from 'react'

import './CSS/Login.css'
import {useNavigate} from 'react-router-dom'


const Login = () => {

   const [name,setName] = useState("")
    const [lastnaem,setPassword] = useState("")

    const correctName = "shribhagwan"
    const correcLastName = "ajay"

    const navigate = useNavigate()


    function handleLogin(){
        if(correctName==name && correcLastName==lastnaem){
            navigate('/service')
        }
        else{
          alert("rong password")
        }
        // console.log({email, password});
    }

  return (
    <>
      <div id="login">
        <h1>Login Page</h1>
        <div id="input-box">
          <input type="text" placeholder='Enter your father name'  onChange={(e)=>setName(e.target.value)}/>
          <input type="text" placeholder='Enter your name'  onChange={(e)=>setPassword(e.target.value)} />
        </div>
        <button type='submit' onClick={handleLogin}>Login</button>
      </div>
    </>
  )
}

export default Login
