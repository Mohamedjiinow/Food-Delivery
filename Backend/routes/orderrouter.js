import express from "express"
import authmidddleware from "../middlewares/auth.js"
import { getDashboardStats, listorders, placeorder, updatestatus, userorders, verifyorder } from "../controllers/ordercontroller.js"

const orderrouter=express.Router();

orderrouter.post("/place",authmidddleware, placeorder);
orderrouter.post("/verify",verifyorder)
orderrouter.post("/useorders",authmidddleware, userorders)
orderrouter.get("/list",listorders)
orderrouter.post("/status",updatestatus)
orderrouter.get("/dashboard-stats", getDashboardStats);

export default orderrouter