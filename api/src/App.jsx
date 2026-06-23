import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './CounterInFun'
import Counter1 from './CounterInClass'
import Wapi from './weatherApi'
import ApiCall from './apiday1'
import GoogleLoginButton from './GoogleLoginButton';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar'
function App() {
  

  return (
    <>
    <h2>Login with Google</h2>
      <GoogleLoginButton />
     {/* <Wapi/> */}
     {/* <ApiCall/> */}
      <Router>
      <Navbar />
      <Routes>
        {/* Define your routes here */}
        <Route path="/" element={<div>Home Page</div>} />
        <Route path="/crop" element={<div>Crop Guide Page</div>} />
        <Route path="/market_price" element={<div>Market Price Page</div>} />
        {/* ... more routes */}
      </Routes>
    </Router>
    <Navbar/>
    </>
  )
}

export default App
