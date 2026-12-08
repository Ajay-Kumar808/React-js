
import React, { useState } from 'react'

import './CSS/Login.css'
import {useNavigate} from 'react-router-dom'


const Login = () => {

   const [name,setName] = useState("")
    const [password,setPassword] = useState("")

    const correctName = "bablu"
    const correcPassword = '123456'

    const navigate = useNavigate()


    function handleLogin(){
        if(correctName==name && correcPassword==password){
            navigate('/about')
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
          <input type="text" placeholder='Enter your brother name'  onChange={(e)=>setName(e.target.value)}/>
          <input type="text" placeholder='Enter passwrod'  onChange={(e)=>setPassword(e.target.value)} />
        </div>
        <button type='submit' onClick={handleLogin}>Login</button>
      </div>
    </>
  )
}

export default Login
