import { useState } from 'react'
import {Routes, Route} from "react-router-dom"

//pages
import Cartpage from './pages/cart.jsx'
import Home from './pages/home.jsx'
import Navbar from './components/nav.jsx'

//css
import './css/home.css'
import './css/cart.css'
import './css/nav.css'

const products = [
    {
      id: 1,
      "name": "Product 1",
      img: "/img/photo13.webp",
      "price":"₹499"
    },
    {
      id: 2,
      "name": "Product 2",
      img: "/img/photo14.webp",
      "price":"₹599"
    },
    {
      id: 3,
      "name": "Product 3",
      img: "/img/photo15.jpg",
      "price":"₹399"
    },
    {
      id: 4,
      "name": "Product 4",
      img: "/img/photo16.jpg",
      "price":"₹699"
    },
    {
      id: 5,
      "name": "Product 5",
      img: "/img/photo15.jpg",
      "price":"₹499"
    },
]


function App(){
  const [cart, setCart] = useState([])

  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home products={products} setCart={setCart} cart={cart} />} />
      <Route path="/cart"  element={<Cartpage cart={cart} setCart={setCart} />} />
    </Routes>
    </>
  )
}

export default App