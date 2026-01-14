import React from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'

const Navbar = ({ logout }) => {
  const token = localStorage.getItem('adminToken');

  const handleLogoutClick = () => {
    console.log("Logout button-ka waa la riixay!"); // Haddii kan uusan soo bixin, badanka ayaa dhib qaba
    if (logout) {
      logout();
    } else {
      console.log("Function-ka logout ma soo gaarin Navbar");
    }
  };

  return (
    <div className='navbar'>
      <img className='logo' src={assets.logo} alt="" />
      
      <div className="navbar-right">
        {token ? (
          // U bedel onClick-ka function-kan cusub si aad u tijaabiso
          <button onClick={handleLogoutClick} className="logout-button">Logout</button>
        ) : (
          <img className='profile' src={assets.profile_image} alt="Profile" />
        )}
      </div>
    </div>
  )
}

export default Navbar