import About from "./components/pages/About";
import Contact from "./components/pages/Contact";
import Home from "./components/pages/Home" 
import { Routes, Route } from "react-router";
// import Login from "./components/pages/Login";

import Navbar from './components/reuseable/navbar'
import SingleProduct from "./components/reuseable/SingleProduct";
import AddtoCart from "./components/pages/AddtoCart";

function App() {

  return (
    <>
    
     <Navbar/>
    
    <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/about" element={<About/>}></Route>
      <Route path="/cartpage" element={<AddtoCart />}></Route>
      <Route path="/contact" element={<Contact/>}></Route>
      {/* <Route path="/login" element={<Login/>}></Route> */}
      <Route path="/singleproduct/:id" element={<SingleProduct/>}></Route>
    </Routes>
    </>
  )
}

export default App
