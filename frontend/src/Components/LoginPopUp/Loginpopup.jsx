import React, { useContext, useState } from 'react'
import './Loginpopup.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../Context/StoreContext'
import axios from 'axios'


const Loginpopup = ({setshowlogin}) => {

    const {url, settoken}=useContext(StoreContext)

    const [Currstate, setCurrstate] = useState("Login")
    const [data, setdata]=useState({
        name:"",
        email:"",
        password:""
    })

    const onchangehundler=(event)=>{
        const name= event.target.name;
        const value= event.target.value;

        setdata(data=>({...data,[name]:value}))
    }

    const onlogin= async(event)=>{
       event.preventDefault()
       let newurl= url;
       if(Currstate==="Login"){
          newurl+="/api/user/login"
       }else{
        newurl +="/api/user/register"
       }

       const response=await axios.post(newurl,data)

       if(response.data.success){
          settoken(response.data.token)
          localStorage.setItem("token",response.data.token);
          setshowlogin(false)
       }else{
        alert(response.data.message)
       }

    }

  return (
    <div className='Login-Popup'>
        <form onSubmit={onlogin} className="login-popup-container">
            <div className="login-popup-title">
                <h2>{Currstate}</h2>
                <img onClick={()=>setshowlogin(false)} src={assets.cross_icon} alt="" />
            </div>
            <div className="login-popup-inputs">
                {Currstate==="Login"?<></>: <input name='name' onChange={onchangehundler} value={data.name} type="text" placeholder='Your Name' required />}
               
                <input name='email' onChange={onchangehundler} value={data.email} type="email" placeholder='Your Email' required />
                <input name='password' onChange={onchangehundler} value={data.password} type="password" placeholder='Your Password' required />
            </div>
            <button type='submit'>{Currstate==="SignUp"?"Create Account":"Login"}</button>
            <div className="login-popup-condition">
                <input type="checkbox" required />
                <p>by Continuing, i agree to the terms of use & privacy Policy</p>
            </div>
            {Currstate==="Login"
            ?<p>Create a new Account?<span onClick={()=>setCurrstate("SignUp")}>Click here</span></p>
            :<p>Already Have An account? <span onClick={()=>setCurrstate("Login")}>Login here</span></p> 
        } 
        </form>
    </div>
  )
}

export default Loginpopup