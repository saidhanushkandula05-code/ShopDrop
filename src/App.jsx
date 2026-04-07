import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Product'
import Login from './pages/Login'
import Cart from './components/Cart'

export default function App() {
  const [user, setUser] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar user={user} setUser={setUser} onCartClick={() => setCartOpen(true)} />
        <Cart open={cartOpen} onClose={() => setCartOpen(false)} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </CartProvider>
  )
}