import React, { useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets';

const LoginPopup = ({setShowLogin}) => {

const [currState,setCurrState] = useState("Sign Up");

  return (
    <div>
       <form action="" className='login-popup-container'>
        <div className="login-popup-title">
            <h2>{currState}</h2>
            <img onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt="" />
        </div>
        <div className="login-popup-input">
            {currState==="Login"?<></>:   <input type="text" placeholder='Enter Full Name' required /> }
            <input type="email" placeholder='Enter Email' required/>
            <input type="password" placeholder='Enter Password' required />
        </div>
        <button>{currState==="Sign Up"?"Create Account":"Login"}</button>
        <div className='login-popup-condition'>
            <input className='checkit' type="checkbox" required/>
            <p>By Continuing, I agree to the terms and Conditions</p>
        </div>
        {currState==="Login"
        ?  <p>Create Account? <span onClick={()=>setCurrState("Sign Up")}>Click Here</span></p>
        :    <p>Already have an Account? <span  onClick={()=>setCurrState("Login")}>Login</span></p>
        }
       </form>
    </div>
  )
}

export default LoginPopup