import React from "react"
export  default class Sample extends React.Component{
   
    render(){
        // destructing
        let {data:a}=this.props

        // let {name}=this.arr
        console.log(this.props.data2)
        let {name:n}=this.props.data2
      return(
        <h1>Hello {n} developers</h1>
      )
    }
  }; 

 