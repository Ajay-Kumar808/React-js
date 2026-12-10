import React, { useState } from 'react'
import DashboardLayout from '../Components/DashboardLayout'
import './CSS/Login.css'
import {useNavigate} from 'react-router-dom'


const Login = () => {
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

    const correctEmail = "1234"
    const correcPassword = '1234'

    const navigate = useNavigate()


    function handleLogin(){
        if(correctEmail==email && correcPassword==password){
            navigate('/dashboards')
        }
        // console.log({email, password});
    }
  return (  
    <>
    <div className="login-outer">
    <h1>Login Page</h1>

     Inter your password:
     <br />
    <input type="password" name="" id=""  onChange={(e)=>setEmail(e.target.value)}/>
<br />
    Inter your repassword:
    <input type="password" onChange={(e)=>setPassword(e.target.value)} />
    <br /><br /> 
<button onClick={handleLogin}>Login</button>
    </div>
    </>
  )
}

export default Login
