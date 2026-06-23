import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// import Stateinfun from 'Stateinfun.jsx'
import StateInClass from './Stateinclass.jsx'
import Bulb from'./bulbtask.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    {/* <StateInClass/> */}
    <Bulb/>
   </div>
  )
}

export default App
