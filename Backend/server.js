import express from "express"
import cors from "cors"
import { connectDB } from "./config/db.js"
import foodrouter from "./routes/foodroute.js"
import userrouter from "./routes/userroute.js"
import 'dotenv/config'
import carrouter from "./routes/cartrouter.js"
import orderrouter from "./routes/orderrouter.js"
import adminRoutes from "./routes/adminRoutes.js"

//app config
const app =express()
const port= 4000

//middleware

app.use(express.json())
app.use(cors())

//db connection
connectDB()


//API end point

app.use("/api/food",foodrouter)
app.use('/images', express.static('uploads'));
app.use("/api/user",userrouter)
app.use("/api/cart", carrouter)
app.use("/api/order",orderrouter)
app.use("/api/admin",adminRoutes)


app.get("/",(req, res)=>{
    res.send("API IS working")
})

app.listen(port,()=>{
    console.log(`server started on http://localhost:${port}`)
})

//mongodb+srv://mr_jinow:mr_jinow@cluster0.fis0tcc.mongodb.net/?