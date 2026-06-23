import React from "react";
import './nav.css'

export default class NavInClass extends React.Component{
    render(){
        return(
            <nav>
                <div className="logo">
                    <h2>Logo</h2>
                </div>
                <div className="links">
                    <p><a href="#">Home</a></p>
                    <p><a href="#">About</a></p>
                    <p><a href="#">Service</a></p>
                    <p><a href="#">Contact</a></p>
                </div>
            </nav>
        )
    }
}