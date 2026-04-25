import { useState } from 'react'


import './App.css'
import AddProduct from './pages/AddProduct'
import ProductDetails from './pages/ProductDetails'
import Product from './pages/Product'
import Home from './pages/Home'
import NavBar from './component/NavBar'
// import Products from './component/Products'
import { Route, Routes,BrowserRouter } from "react-router-dom";





function App() {
 

  return (
    <>
     <BrowserRouter>
      <NavBar/>
      <Routes>
          <Route path="/" element={ <Home/> } />
          <Route path="/product" element={ <Product /> } />
          <Route path="/add-product" element={ <AddProduct /> } />
          <Route path="/product/:id" element={ <ProductDetails /> } />
          
      </Routes>
      </BrowserRouter>
     {/* <Products /> */}

    
    
    </>
  )
}

export default App
