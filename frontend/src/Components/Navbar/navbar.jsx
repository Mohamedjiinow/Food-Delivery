import './navbar.css'
import React, { useContext, useState } from 'react'
import {assets} from '../../assets/assets'
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from '../../Context/StoreContext';


const navbar = ({setshowlogin}) => {
const [menu, setmenu] = useState("Home");
const {getTotalCartAmount, token, settoken} = useContext(StoreContext);
const navigate= useNavigate();
const logout= ()=>{
      localStorage.removeItem("token")
      settoken("")
      navigate("/")

}

  return (
    <div className='navbar'>
      <Link to="/" >  <img src={assets.logo} alt=""className='logo' /> </Link>
        <ul className='navbar-menu'>
  <li>
    <Link to='/' onClick={() => setmenu("Home")} className={menu === "Home" ? "active" : ""} >Home </Link> </li>
<li>
    <a href='#exploremenu' onClick={() => setmenu("Menu")} className={menu === "Menu" ? "active" : ""}>Menu</a>
  </li>

  <li> <a href='#app-download' onClick={() => setmenu("Mobile App")} className={menu === "Mobile App" ? "active" : ""} >
      Mobile App</a> </li>

  <li> <a href='#footer' onClick={() => setmenu("Contact Us")} className={menu === "Contact Us" ? "active" : ""}
    >Contact Us</a></li>
</ul>
        <div className="navbr-right">
            {
            /* <img src={assets.search_icon} alt="" /> */
            }
        <div className="navbar-serarch-icon">
        <Link to="/cart" > <img src={assets.basket_icon} alt="" /> </Link>
        <div className={getTotalCartAmount()===0?"":"dot"}></div>
        </div>

        {!token?<button onClick={()=>setshowlogin(true)} >Sign in</button>
        : <div className='navbar-profile'>
           <img src={assets.profile_icon} alt="" />
           <ul className="nav-profile-dropdown">
            <li onClick={()=>navigate('/myorders')}><img src={assets.bag_icon} alt="" /> <p>Orders</p> </li>
            <hr />
            <li onClick={logout}><img src={assets.logout_icon} alt="" /> <p>Logout</p> </li>
           </ul>
        </div>
        }
        </div>
    </div>
  )
}

export default navbar