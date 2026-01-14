import usermodel from "../models/usermodel.js"



//addto cart

const addtocart= async(req,res)=>{
      try {
        let userData=await usermodel.findOne({_id:req.body.userId});
        let cartData =await userData.cartData;
        if(!cartData[req.body.itemId]){
            cartData[req.body.itemId]=1
        }
        else{
            cartData[req.body.itemId]+=1
        }
        await usermodel.findByIdAndUpdate(req.body.userId,{cartData});
        res.json({success:true,message:"added to cart"})
      } catch (error) {
        console.log(error);
        res.json({success:false,message:"error"})
      }
}

//remove items from cart

const removefromcart= async(req,res)=>{
    try {
        let userData= await usermodel.findById(req.body.userId);
        let cartData= await userData.cartData;
        if(cartData[req.body.itemId]>0){
           cartData[req.body.itemId]-=1;
        }
        await usermodel.findByIdAndUpdate(req.body.userId,{cartData});
        res.json({success:true,message:"removed from the cart"})

    } catch (error) {
        console.log(error);
        res.json({success:false,message:"error"});
    }
}


//fetch uer cart data

const getcart= async(req,res)=>{
   try {
        let userData= await usermodel.findById(req.body.userId);
        let cartData= await userData.cartData ||{};
        res.json({success:true,cartData})

    } catch (error) {
        console.log(error);
        res.json({success:false,message:"error"});
    }
         
}

export {addtocart, removefromcart, getcart}