import React, {useEffect, useState } from 'react'
import './PlaceOrder.css'
import { useContext } from 'react'
import { StoreContext } from '../../Context/StoreContext'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const PlaceOrder = () => {


  const {getTotalCartAmount,token,food_list,cartItems,url}=useContext(StoreContext);

const [data,setdata]= useState({
  firstname:"",
  lastname:"",
  email:"",
  street:"",
  city:"",
  state:"",
  zipcode:"",
  country:"",
  phone:""
})

const onchangehundler=(event)=>{
  const name=event.target.name;
  const value=event.target.value;
  setdata(data=>({...data,[name]:value}))
}

const placeorder=async(event)=>{
event.preventDefault();
let orderitems=[];
food_list.map((item)=>{
  if(cartItems[item._id]>0){
let itemInfo=item;
itemInfo["quantity"]= cartItems[item._id];
orderitems.push(itemInfo)
  }
})
let orderData={
  address:data,
  items:orderitems,
  amount:getTotalCartAmount()+2,
}
let response= await axios.post(url+"/api/order/place",orderData,{headers:{token}});
if (response.data.success){
  const {session_url}= response.data;
  window.location.replace(session_url);
}else{
  alert("error");
}
}
const navigate= useNavigate();

useEffect(()=>{
  if(!token){
    navigate('/cart')
  }else if(getTotalCartAmount()===0){
    navigate('/cart')
  }
},[token])
  return (
    <form onSubmit={placeorder} className='place-order'>
      <div className="place-order-left">
        <p className='title'>Delivery Information</p>
        <div className="mult-fields">
        <input required name='firstname' onChange={onchangehundler} value={data.firstname} type="text" placeholder='first name' />
        <input required  name='lastname' onChange={onchangehundler} value={data.lastname} type="text" placeholder='Last name' />
        </div>
         <input required  name='email' onChange={onchangehundler} value={data.email} type="email" placeholder='Email Address' />
        <input required  name='street' onChange={onchangehundler} value={data.street} type="text" placeholder='Street' />
        <div className="mult-fields">
        <input required  name='city' onChange={onchangehundler} value={data.city} type="text" placeholder='City' />
        <input required name='state' onChange={onchangehundler} value={data.state} type="text" placeholder='State' />
        </div>
        <div className="mult-fields">
        {/* <input required name='zipcode' onChange={onchangehundler} value={data.zipcode} type="text" placeholder='Zip code' />
        <input required name='country' onChange={onchangehundler} value={data.country} type="text" placeholder='Country' /> */}
        </div>
        <input required name='phone' onChange={onchangehundler} value={data.phone} type="text" placeholder='Phone' />
      </div>
      <div className="place-order-right">
         <div className="cart-total">
        <h2>Cart Totals</h2>
        <div>
           <div className="cart-total-details">
            <p>SubTotal</p>
            <p>${getTotalCartAmount()}</p>
          </div>
          <hr />
          <div className="cart-total-details">
            <p>Delivery Fee</p>
            <p>${getTotalCartAmount()===0?0:2}</p>
          </div>
          <hr />
          <div className="cart-total-details">
            <p>Total</p>
            <p>${getTotalCartAmount()===0?0:getTotalCartAmount()+2}</p>
          </div>
        </div>
        <button type='submit'>Proceed To Payment</button>
      </div>
      </div>
    </form>
  )
}

export default PlaceOrder