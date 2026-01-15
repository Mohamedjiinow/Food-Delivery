import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Sidebar from './Components/Sidebar/Sidebar'
import { Routes, Route, Navigate } from 'react-router-dom'
import Add from './Pages/Add/Add'
import Orders from './Pages/Orders/Orders'
import List from './Pages/List/List'
import AdminLogin from './Components/adminlogin/AdminLogin'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AdminDashboard from './Pages/Dashboard/dashoard'
// import Report from './Pages/Report/Report'

const App = () => {
  const url = 'http://localhost:4000';
  const token = localStorage.getItem('adminToken');

  // Function-ka saxsan ee logout
  const logout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminName');
    // Halkii navigate loo isticmaali lahaa, isticmaal reload si state-ka loo nadiifiyo
    window.location.href = "/login"; 
  };

  if (!token) {
    return (
      <>
        <ToastContainer />
        <Routes>
          <Route path="/login" element={<AdminLogin url={url} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </>
    );
  }

  return (
    <div>
      <ToastContainer />
      {/* HUBI: In halkan lagu dhex daray logout={logout} */}
      <Navbar logout={logout} />
      <hr />
      <div className="app-content">
        <Sidebar />
        <Routes>
          <Route path="/" element={<Navigate to="/add" />} />
          <Route path="/add" element={<Add url={url} />} />
          <Route path="/list" element={<List url={url} />} />
          <Route path="/dashboard" element={<AdminDashboard url={url} />} />
          {/* <Route path="/report" element={<Report url={url} />} /> */}
          <Route path="/orders" element={<Orders url={url} />} />
        </Routes>
      </div>
    </div>
  )
}

export default App