import axios from "axios";
import { createContext, useEffect, useState } from "react";


export const StoreContext= createContext(null)

const StoreContextProvider=(props)=>{

    const [food_list,setfoodlist]=useState([])

    const [cartItems, setcartItems] = useState({})
    const url="http://localhost:4000";
    const [token,settoken]= useState("")

    const addTocart= async(itemId)=>{
        if (!cartItems[itemId]){
            setcartItems((prev)=>({...prev,[itemId]:1}))
        }
        else{
            setcartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}))
        }
        if(token){
            await axios.post(url+"/api/cart/add",{itemId},{headers:{token}})
        }
    }

    const removeFromCart= async(itemId)=>{
        setcartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
        if(token){
            await axios.post(url+"/api/cart/remove",{itemId},{headers:{token}})
        }
    }

    const getTotalCartAmount=()=>{
        let TotalAmount=0;
        for(const item in cartItems){
            if(cartItems[item]>0){
            let itemInfo= food_list.find((product)=>product._id===item);
            TotalAmount += itemInfo.price*cartItems[item]
        }
        }
        return TotalAmount;
    }
    const fetchfoodlist= async()=>{
        const response= await axios.get(url+"/api/food/list")
        setfoodlist(response.data.data)
    }

    const loadcartdata=async(token)=>{
        const response =await axios.post(url+"/api/cart/get",{},{headers:{token}})
        setcartItems(response.data.cartData);
    }
    useEffect(()=>{
        
         async function loadData() {
            await fetchfoodlist()
             if(localStorage.getItem("token")) {
            settoken(localStorage.getItem("token"))
            await loadcartdata(localStorage.getItem("token"))
         } 
         }
         loadData();
    },[])

    const contextValue={
        food_list,
        cartItems,
        setcartItems,
        addTocart,
        removeFromCart,
        getTotalCartAmount,
        url,
        token,
        settoken
    }
    return(
       <StoreContext.Provider value={contextValue}>
        {props.children}
        </StoreContext.Provider>
    )
}

export default StoreContextProvider;