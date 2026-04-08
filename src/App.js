import React,{useState} from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import NavbarComponent from './Components/NavbarComponent'
import Home from './Components/Home'
import Products from './Components/Products'
import Cart from './Components/Cart'
import Contact from './Components/Contact'
import FooterComponent from './Components/FooterComponent'

const App = () => {
  const [cartItems, setCartItems] = useState([])    
  return (
    <div className='App'>
      <NavbarComponent  cartItems={cartItems}/> 
      <Routes>
        <Route path="/" element={<Home  cartItem={cartItems} setCartItems={setCartItems}/>} />
        <Route path="/products" element={<Products cartItems={cartItems} setCartItems={setCartItems} />}  />
        <Route path="/cart" element={<Cart cartItems={cartItems} setCartItems={setCartItems}/>} />
        <Route path="/contact" element={<Contact />} />
      </Routes> 
      <FooterComponent />
     </div>
  )
}

export default App