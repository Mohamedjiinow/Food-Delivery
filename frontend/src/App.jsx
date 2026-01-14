import React, { useState } from 'react'
import Navbar from './Components/Navbar/navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home/Home'
import Cart from './Pages/Cart/Cart'
import PlaceOrder from './Pages/PlaceOrder/PlaceOrder'
import Footer from './Components/Footer/Footer'
import Loginpopup from './Components/LoginPopUp/Loginpopup'
import Verify from './Pages/verify/Verify'
import Myorders from './Pages/myorders/myorders'

const App = () => {
  const [showlogin, setshowlogin] = useState(false)
  return (
    <>
    {showlogin?<Loginpopup setshowlogin={setshowlogin}/>:<></>}
    <div className='app'>
     <Navbar setshowlogin={setshowlogin} />
     <Routes>
      <Route path='/' element ={<Home />}/>
      <Route path='/cart' element ={<Cart />}/>
      <Route path='/order' element ={<PlaceOrder />}/>
      <Route path='/verify' element ={<Verify/>}/>
      <Route path='/myorders' element ={<Myorders/>}/>
     </Routes>
    </div>
    <Footer />
    </>
  )
}

export default App
