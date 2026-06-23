import React from 'react'
import './nav.css'
import {Link,NavLink} from 'react-router-dom'
export default function Navbar() {
  const styleFun=({isActive})=>{
    return {
      color:isActive ? "red":" ",
      background:isActive ? "black":"white",

    }
  }
  return (
    <div className="container">
            <div>
                <h3>Navbar</h3>
            </div>
            <div>
                <ol>
                    <li><NavLink to="/login" style={styleFun}>Login</NavLink></li>
                    <li><NavLink to="/signup" style={styleFun}>Signup</NavLink></li>
                    <li><NavLink to="/home" style={styleFun}>Home</NavLink></li>
                </ol>
            </div>
        
    </div>
  )
}
