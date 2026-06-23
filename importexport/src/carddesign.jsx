import React from "react"
import "./style1.css"

export default class Card extends React.Component{
   
    render(){

        return(
            <div>
        <div className="container">
            <div className="card">
                <img src={this.props.pic1} className="img1" />
                <br />
                <h2>{this.props.name}</h2>
                <h2><span>Price: </span>$20000</h2>
            </div>
        </div>
       </div>
        )
       
  }
};
