import express from 'express'
import { addtocart, removefromcart, getcart } from '../controllers/cartcontroller.js'
import authmiddleware from '../middlewares/auth.js';

const carrouter= express.Router();

carrouter.post("/add", authmiddleware, addtocart )
carrouter.post("/remove", authmiddleware, removefromcart)
carrouter.post("/get", authmiddleware, getcart)


export default carrouter