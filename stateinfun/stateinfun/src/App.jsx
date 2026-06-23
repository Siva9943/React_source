// import { useState } from 'react'
// import './App.css'
// import StateInFun from './stateinfun'
// import Subscribe from './subscribe'
// import Task from './task'
import BootstrapInClass from './router'
import './router.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { FaFacebook } from "react-icons/fa6";
import { SiSemanticuireact } from "react-icons/si";
import { MdAddReaction } from "react-icons/md";


 
function App() {
  let details=[
    {
      no:1,
      color:"text-primary",
      title:"Frontend",
      bg:"primary",
      icon:<SiSemanticuireact/>
    },
    {
      no:2,
      color:"text-danger",
      title:"Backend",
      bg:"danger",
      icon:<FaFacebook />
    },
    {
      no:3,
      color:"text-warning",
      title:"Fullstack",
      bg:"warning",
      icon:[<MdAddReaction />,<FaFacebook />]
    }
  ]
  return (
    <>
       {/* <StateInFun /> */}
       {/* <Subscribe /> */}
       {/* <Task/> */}

       <Container fluid>
          <Row className='vh-100 bg-primary align-items-center'>
            <Col><BootstrapInClass data={details[0]}/></Col>
            <Col><BootstrapInClass data={details[1]}/></Col>
            <Col><BootstrapInClass data={details[2]}/></Col>
          </Row>
       </Container>
    </>
  )
}

export default App
