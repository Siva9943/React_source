import React from "react";
import Spinner from 'react-bootstrap/Spinner';
import './style.css'
import img from './assets/image.png'

export default class LifeCycle extends React.Component{
    
     constructor(){
        super();
        this.state={status:true}
        console.log("Constructor")
        
     }
     componentDidMount(){
        console.log("Did Mount")
        setTimeout(()=>{
             this.setState({status:false})
      },1000)
        // let color=document.getElementById("color").style="color:red"
     }
       componentDidUpdate(){
        setTimeout(()=>{
            this.setState({status:true})
     },1000)
       }
    render(){
       console.log("render")
        return(
            <>
            <h1 id="color">Hello life</h1>
            {this.state.status===true?  <Spinner animation="border" variant="primary" />: <img src={img} alt="bird" className="Photo"/>}
           
            {/* <Spinner animation="grow" variant="danger" /> */}
           
            </>
        )
    }
}