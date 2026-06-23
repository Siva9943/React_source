import { useState } from 'react'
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
      <NavInClass/>
      <HomeInClass/>
      <AboutInClass/>
      <Serviceinfun/>
      <Contactinfun/>

    </>
  )
}

export default App
