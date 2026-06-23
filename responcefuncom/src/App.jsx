// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import "./style.css"
// import Responce from "./responcetask.jsx"
// import img1 from "./banner.webp"
// import img2 from "./imag.png"
// import img3 from "./image2.png"
// import img4 from "./image4.png"


// function App() {
//   let user = [
//     {
//       pic : img1,
//       head : "lion",
//       about:"Lions are large, powerful big cats known as the kings of the jungle, living in prides and primarily found in Africa. They are apex predators with strong teamwork skills, relying on their speed and strength to hunt prey",
//       where : "right",
//       imagepad :"profile-right"
//     },
//     {
//       pic : img2,
//       head : "Cat",
//       about:"Cats are small, carnivorous mammals known for their agility, curiosity, and independent nature. They have been domesticated for thousands of years and are popular pets due to their playful and affectionate behavior",
//       where : "left",
//       imagepad :"profile-left"
//     },
//     {
//       pic :img3,
//       head : "Dog",
//       about:"Dogs are loyal and intelligent animals that have been domesticated for thousands of years as companions and working partners",
//       where : "right",
//       imagepad :"profile-right"
//     },
//     {
//       pic : img4,
//       head : "Wild Fox",
//       about: "Wild foxes are small, cunning mammals known for their agility, intelligence, and adaptability to various environments. They are primarily nocturnal hunters",
//       where : "left",
//       imagepad :"profile-left"
//     },
//   ]

//   return (
//     <div className="container">
//       <div className="box right-box">
//         <Responce data={user[0]}/>
//       </div>
//       <div className="box left-box">
//       <Responce data={user[1]}/>
//       </div>
//       <div className="box right-box">
//       <Responce data={user[2]}/>
//       </div>
//       <div className="box left-box last">
//       <Responce data={user[3]}/>
//       </div>
      
      
      
      
//     </div>
//   )
// }



// // function App() {
// //   let user=[{
// //     name:"Cat",
// //     about:"Cats are small, carnivorous mammals known for their agility, curiosity, and independent nature. They have been domesticated for thousands of years and are popular pets due to their playful and affectionate behavior",
// //     pic:img1,
// //     where : "right",
// //     side:"profile-right"
// //   },{
// //     name:"Lion",
// //     about:"Lions are large, powerful big cats known as the kings of the jungle, living in prides and primarily found in Africa. They are apex predators with strong teamwork skills, relying on their speed and strength to hunt prey.",
// //     pic:img2,
// //     where : "left",
// //     side:"profile-left"
// //   },
// //   {
// //     name:"dog",
// //     about:"Dogs are loyal and intelligent animals that have been domesticated for thousands of years as companions and working partners",
// //     pic:img3,
// //     where : "right",
// //     side:"profile-right"
// //   },
// //   {
// //     name:"Wild Fox",
// //     about:"Wild foxes are small, cunning mammals known for their agility, intelligence, and adaptability to various environments. They are primarily nocturnal hunters", 
// //     pic:img4,
// //     where : "left",
// //     side:"profile-left"
// //   }]
// //   return (
// //     <>
// //     <Responce data={user[0]}/>
// //     <Responce data={user[1]}/>
// //     <Responce data={user[2]}/>
// //     <Responce data={user[3]}/>

// //     </>
// //   )
// // }

// export default 

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './responcetask.jsx'
import "./style.css"
import profile1 from './banner.webp'
import profile2 from './imag.png'
import profile3 from './image1.png'
import profile4 from './image2.png'

function App() {
  let user = [
    {
      pic : profile1,
      head : "Elevate Your Brand with Exceptional Design",
      where : "right",
      imagepad :"profile-right"
    },
    {
      pic : profile2,
      head : "Responsive Design for Every Screen Size",
      where : "left",
      imagepad :"profile-left"
    },
    {
      pic : profile3,
      head : "Design that Speaks to your Audience",
      where : "right",
      imagepad :"profile-right"
    },
    {
      pic : profile4,
      head : "Design that Drives Results for Your Business",
      where : "left",
      imagepad :"profile-left"
    },
  ]

  return (
    <div className="container">
      <div className="box right-box">
        <Card data={user[0]}/>
      </div>
      <div className="box left-box">
      <Card data={user[1]}/>
      </div>
      <div className="box right-box">
      <Card data={user[2]}/>
      </div>
      <div className="box left-box last">
      <Card data={user[3]}/>
      </div>
      
      
      
      
    </div>
  )
}

export default App



