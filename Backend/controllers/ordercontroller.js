import ordermodel from "../models/oredermodel.js";
import usermodel from '../models/usermodel.js';
import foodmodel from "../models/foodmodel.js";
import Stripe from "stripe"


const stripe=new Stripe(process.env.STRIPE_SECRET_KEY)
//placing user order 

const placeorder= async(req,res)=>{

    const frontend_url="http://localhost:5174"
try {
    const neworder= new ordermodel({
        userId:req.body.userId,
        items:req.body.items,
        amount:req.body.amount,
        address:req.body.address
    })
    await neworder.save();
    await usermodel.findByIdAndUpdate(req.body.userId,{cartData:{}})

    const line_items =req.body.items.map((item)=>({
         price_data:{
            currency:"usd",
            product_data:{
                name:item.name
            },
            unit_amount:item.price*100
         },
         quantity:item.quantity
    }))
    line_items.push({
        price_data:{
        currency:"usd",
            product_data:{
                name:"delivery Charges"
            },
            unit_amount:2*100
    },
    quantity:1

    })

    const session= await stripe.checkout.sessions.create({
        line_items:line_items,
        mode:'payment',
        success_url:`${frontend_url}/verify?success=true&orderId=${neworder._id}`,
        cancel_url:`${frontend_url}/verify?success=false&orderId=${neworder._id}`,
    })
    res.json({success:true, session_url:session.url})
} catch (error) {
   
    console.log(error);
    res.json({success:false, message:"Order Failed"});
}
}

const verifyorder = async (req,res)=>{
       const {orderId,success}=req.body;
       try {
        if(success=="true"){
            await ordermodel.findByIdAndUpdate(orderId),{payment:true};
            res.json({success:true,message:"successefully paid"})
        }
        else{
            await ordermodel.findByIdAndDelete(orderId);
            res.json({success:false,message:"not paid"})
        }
       } catch (error) {
        console.log(error);
        res.json({success:false,message:"errror"})
       }
}

//user orders for frontend

const userorders=async(req,res)=>{
try {
    const orders= await ordermodel.find({userId:req.body.userId})
    res.json({success:true,data:orders})
} catch (error) {
    console.log(error);
    res.json({success:false, message:"error"})
}
}


//listorders

const listorders= async(req,res)=>{

try {
    const orders = await ordermodel.find({});
    res.json({success:true, data:orders})
} catch (error) {
    console.log(error);
    res.json({success:false, message:"error"})
}

}

//orderstatus
const updatestatus= async(req,res)=>{
try {
    await ordermodel.findByIdAndUpdate(req.body.orderId,{status:req.body.status});
    res.json({success:true,message:"updated"})
} catch (error) {
    console.log(error);
    res.json({success:false,message:'error'})
}
}


//dashboard
const getDashboardStats = async (req, res) => {
    try {
        // 1. Soo qaado dhammaan xogta lagama maarmaanka ah
        const orders = await ordermodel.find({});
        const usersCount = await usermodel.countDocuments({});
        const foods = await foodmodel.find({});

        // 2. Xisaabi Lacagta Guud (Kaliya kuwa Payment-koodu yahay True)
        const totalRevenue = orders
            .filter(order => order.payment === true)
            .reduce((acc, curr) => acc + curr.amount, 0);

        // 3. Diyaari Status Data (Bar Chart)
        // Waxaan u xisaabinaynaa si waafaqsan Schema-gaaga (status: default "Food processing")
        const statusData = [
            { name: "Processing", value: orders.filter(o => o.status === "Food processing").length },
            { name: "Out for delivery", value: orders.filter(o => o.status === "out for delivery").length },
            { name: "Delivered", value: orders.filter(o => o.status === "deliverred").length },
        ];

        // 4. Diyaari Category Data (Pie Chart)
        const categoryMap = {};
        foods.forEach(f => {
            if (f.category) {
                categoryMap[f.category] = (categoryMap[f.category] || 0) + 1;
            }
        });
        
        const categoryData = Object.keys(categoryMap).map(key => ({
            name: key,
            value: categoryMap[key],
        }));

        // 5. Recent Orders (5-tii u dambeeyay)
        const recentOrders = orders.slice(-5).reverse().map(o => ({
            id: o._id,
            customer: o.address.firstname + " " + o.address.lastname,
            amount: o.amount,
            status: o.status,
            payment: o.payment ? "Paid" : "Pending"
        }));

        res.json({
            success: true,
            stats: {
                totalRevenue,
                orderCount: orders.length,
                userCount: usersCount,
                foodCount: foods.length,
                statusData,
                categoryData,
                recentOrders
            }
        });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error fetching dynamic data" });
    }
}


export {placeorder, verifyorder, userorders, listorders,updatestatus, getDashboardStats}