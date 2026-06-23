import { useState } from 'react'
import { Routes,Route,BrowserRouter} from "react-router-dom";
import HomeInClass from './home'
import AboutInClass from './about'
import Serviceinfun from './service'
import Contactinfun from './contact'
import NavInClass from './nav'
import './home.css'

function App() {
  // let details=[
  //   {
  //     head:"Home",
  //     bg:"box1",
  //   },
  //   {
  //     head:"About",
  //     bg:"box2",
  //   },
  //   {
  //     head:"Service",
  //     bg:"box3",
  //   },
  //   {
  //     head:"Contact",
  //     bg:"box4",
  //   }
  // ]

  return (
    <>
      <BrowserRouter>
        <NavInClass/>
        <Routes>
          <Route path="/" element={<HomeInClass/>}/>
          <Route path="/about" element={<AboutInClass/>}/>
          <Route path="/service" element={<Serviceinfun/>}/>
          <Route path="/contact" element={<Contactinfun
          />}/>
        </Routes>
      </BrowserRouter>
      {/* <HomeInClass/>
      <AboutInClass/>
      <Serviceinfun/>
      <Contactinfun/> */}

    </>
  )
}

export default App
