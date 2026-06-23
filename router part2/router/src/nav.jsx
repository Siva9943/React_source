import React from "react";
import './nav.css'
import {Link} from 'react-router-dom'

export default class NavInClass extends React.Component{
    render(){
        return(
            <nav>
                <div className="logo">
                    <h2>Logo</h2>
                </div>
                <div className="links">
                    <p><Link to="/">Home</Link></p>
                    <p><Link to="/about">About</Link></p>
                    <p><Link to="/service">Service</Link></p>
                    <p><Link to="/contact">Contact</Link></p>
                </div>
            </nav>
        )
    }
}