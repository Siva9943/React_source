import { createContext,useContext,useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, BrowserRouter } from "react-router-dom";
import "./App.css";

import LeftSide from "./left_fun";
import RightSide from "./right_fun";
import LoginPage from "./Components/LoginPage";
import SignupPage from "./Components/SignupPage";
import IndexPage from "./Components/IndexPage";
import ProfileDashboard from "./Components/ProfileDashboard";
import FormData from "./test";
import BrandSearch from "./BrandFilter";
import Todo from "./TodoList";
import UseRef from "./UseRef";
import UseEffects from "./UseEffects";
import UseReducers from "./UseReducer";
import CustomeFilter from "./CustomFilters";

import Navbar from "./pages/navbar";
import Login from "./pages/login";
import Signup from "./pages/signup"
import Home from "./pages/home"

// function DashboardLayout({ cart, setCart }) {
//   const addToCart = (product) => {
//     setCart((prevCart) => {
//       const existingProduct = prevCart.find((item) => item.name === product.name);
//       if (existingProduct) {
//         return prevCart.map((item) =>
//           item.name === product.name
//             ? { ...item, count: item.count + 1, totalPrice: item.totalPrice + Number(item.price) }
//             : item
//         );
//       } else {
//         return [...prevCart, { ...product, count: 1, totalPrice: Number(product.price) }];
//       }
//     });
//   };

//   return (
//     <div className="container">
//       <LeftSide setProduct={addToCart} />
//       <RightSide details={cart} />
//     </div>
//   );
// }

export const Summa=createContext()

function App() {
  // const [cart, setCart] = useState([]);
  const val=0;
  const obj=["siva","aji","selva","sathish"]
  const initialvalue={
    count:0
  }
  

  const [c,setCount]=useState(1)
  return (
    <>
    <div className="con">
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/home" element={<Home/>} ></Route>
        <Route path="/signup" element={<Signup/>} ></Route>
        <Route path="/login" element={<Login/>} ></Route>
      </Routes>
      {/* <Summa.Provider value={{c,setCount}}>
        <CustomeFilter/>
      </Summa.Provider> */}
    </BrowserRouter>
    </div>
    </>
    )
}


{/* <Test obj={obj}/> */}
    {/* <OnTyping/> */}
    {/* <FormData/> */}
    {/* <BrandSearch/> */}
    {/* <Todo/> */}
    {/* <UseRef/> */}
    {/* <UseEffects/> */}
    {/* <UseReducers/> */}

    // <Router>
    //   <Routes>
    //     <Route path="/" element={<IndexPage />} />
    //     <Route path="/login" element={<LoginPage />} />
    //     <Route path="/signup" element={<SignupPage />} />
    //     <Route path="/dashboard" element={<ProfileDashboard />} />
    //     <Route path="/app" element={<DashboardLayout cart={cart} setCart={setCart} />} />
    //     <Route path="*" element={<Navigate to="/" />} />
    //   </Routes>
    // </Router>
  

export default App;
