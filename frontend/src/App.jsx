/* 
  Namaskaram Patna - Root Application Router Component (React SPA Version)
  
  Yeh root routing component hai jo url paths (like /menu, /reservation, /admin/dashboard) ko
  unke respective page components se link karta hai.
  Humne isme standard react-router-dom framework configuration ki hai:
  - `<Routes>` aur `<Route>` maps page mapping ke liye.
*/

import React from 'react'
import { Routes, Route } from 'react-router-dom'

// Customer Side Pages imports
import Home from './pages/Home'
import Menu from './pages/Menu'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Reservation from './pages/Reservation'
import Gallery from './pages/Gallery'
import Reviews from './pages/Reviews'
import Contact from './pages/Contact'
import Profile from './pages/Profile'
import Login from './pages/Login'

// Admin Side Pages imports (privileged panels)
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminOrders from './pages/admin/AdminOrders'
import AdminMenu from './pages/admin/AdminMenu'
import AdminReservations from './pages/admin/AdminReservations'
import AdminSliders from './pages/admin/AdminSliders'

function App() {
  return (
    // URL routers routes config mapping starts here
    <Routes>
      {/* 
        Customer Pages:
        Standard consumers ke liye visual sections mapping.
      */}
      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/reservation" element={<Reservation />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/reviews" element={<Reviews />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/login" element={<Login />} />
      
      {/* 
        Admin Management Pages:
        Operations, bookings aur reviews handle karne ke liye managers interfaces map.
      */}
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/orders" element={<AdminOrders />} />
      <Route path="/admin/menu" element={<AdminMenu />} />
      <Route path="/admin/reservations" element={<AdminReservations />} />
      <Route path="/admin/sliders" element={<AdminSliders />} />
    </Routes>
  )
}

export default App
