import React from 'react'
import './Orders.css'
import { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useEffect } from 'react'
import {assets}from "../../assets/assets"

const Orders = ({url}) => {


const [orders,setorders]=useState([])

const fetchallorders=async()=>{
const response= await axios.get(url+"/api/order/list");
if(response.data.success){
    setorders(response.data.data)
    console.log(response.data.data)
}else{
toast.error('error')
}
}

const statushundler= async(event, orderId)=>{
 const response= await axios.post(url+"/api/order/status",{
  orderId,
  status:event.target.value,
 })
 if(response.data.success){
  await fetchallorders()
 }
}
useEffect(()=>{
fetchallorders()
},[])
  return (
    <div className='order add'>
      <h3>Order page</h3>
      <div className="order-list">
        {orders.map((order,index)=>(
          <div key={index} className="order-item">
             <img src={assets.parcel_icon} alt="" />
             <div>
              <p className='order-item-food'>
                {order.items.map((item,index)=>{
                  if(index===order.items.length-1){
                    return item.name+"x"+item.quantity
                  }else{
                    return item.name+"x"+item.quantity+", "
                  }
                })}
              </p>
              <p className='order-item-name'>CustName: {order.address.firstname+" "+order.address.lastname}</p>
              <div className='order-item-address'>
                <p>{order.address.street+", "}</p>
                <p>{order.address.city+", "+order.address.state+", "}</p>
              </div>
              <p className='order-item-phone'>phone: {order.address.phone}</p>
             </div>
             <p>Items: {order.items.length}</p>
             <p>price: ${order.amount}</p>
             <select onChange={(event)=>statushundler(event,order._id)} value={order.status} ><option value="food Processing">Food Processing</option>
             <option value="out for delivery">Out for delivery</option>
             <option value="deliverred">Deliverred</option></select>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders