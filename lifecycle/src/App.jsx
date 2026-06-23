import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from 'react'
import LifeCycle from './lifecycle'
import 'bootstrap/dist/css/bootstrap.min.css';
import Counter from './lifecycle2'
import LifecycleinFUN from './lifecycleinFUN'
import GameScene from './cubegame'
import LudoGame from './ludo'

function App(){
  // const [temp1,setCount]=useState(true)
  // const btn=()=>{
  //   setCount=(!temp1)
  // }
  return(
    <>
    <LudoGame/>
    {/* <GameScene/> */}
    {/* <Counter/> */}
    {/* { temp1===true? <LifecycleinFUN/> : "bye"}
    <button onClick={btn}>Hide</button> */}
    
    </>
  )
}
// class App extends React.Component{
//   constructor(){
//     super();
//     this.state={
//     status:true,
//   }
//   this.handle=this.btn.bind(this);
//  }
//  btn(){
//   this.setState({status:!this.state.status})
//  }
//  componentDidMount(){
//     console.log("Did Mount App")
//  }
   
//   render(){
//     // console.log("render App")
//     return(
//       <>
//         {/* <LifeCycle/> */}
//         {/* {this.state.status===true ? <Counter/>:"this is false"}
//         <button onClick={this.handle}>Hide</button> */}
//         <lifecycleinFUN/>

//       </>
//     )
//   }
// }

export default App