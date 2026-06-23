import './App.css'
 import Product from './product'
 import Show from './show'
 import img1 from "./assets/apple.jpg"
 import img2 from './graphes.jpg'
 import img3 from './mango.jpg'
 import img4 from './orange.jpg'
import { useState } from 'react'
import Show from './fun1'
import Btn from './fun2'


function App() {



  const [count,SetCount]=useState(0)
   let details=[{
       "name":"Apple",
       "kg":"1",
       "price":"299",
       "img":img1,
   },
     {
       "name":"Graphes",
       "kg":"1",
       "price":"499",
       "img":img1
     },
     {
       "name":"Mango",
       "kg":"1",
       "price":"199",
       "img":img1

     },
     {
       "name":"Orange",
       "kg":"1",
       "price":"99",
       "img":img1,
     }
     ]

  return (
    <>
      <Show Count_num={count}/>
      <Btn Btn_click={SetCount} bg={count}/>

     <div className='container'>
    <div className='div1'>
    <Product info={details[0]}/>
    <Product info={details[1]}/>
    <Product info={details[2]}/>
    <Product info={details[3]}/>
  
    </div>
    <div>
      <Show/>
    </div>
    </div> 
    </>
  )
}

export default App
