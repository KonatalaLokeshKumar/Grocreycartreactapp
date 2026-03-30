import React from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import NavbarComponent from './Components/NavbarComponent'
import Home from './Components/Home'
import Products from './Components/Products'
import Cart from './Components/Cart'
import Contact from './Components/Contact'
import FooterComponent from './Components/FooterComponent'

const App = () => {
  return (
    <div className='App'>
      <NavbarComponent /> 
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/contact" element={<Contact />} />
      </Routes> 
      <FooterComponent />
     </div>
  )
}

export default App