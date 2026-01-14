import usermodel from "../models/usermodel.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import validator from "validator"


//login user
const loginuser = async(req,res)=>{
const {email, password}=req.body;
try {
    const user =await usermodel.findOne({email})
    
    if(!user){
     return res.json({success:false,message:"user does not exist"})
    }

    const ismatch= await bcrypt.compare(password,user.password)
    if(!ismatch){
        return res.json({success:false,message:"your password is Incorrect"})
    }

    const token = createtoken(user._id);
    res.json({success:true,token})
} catch (error) {
    console.log(error);
    res.json({success:false,message:"error"})
}
}
const createtoken= (id)=>{
    return jwt.sign({id}, process.env.JWT_SECRET)
}
//Register user
const registeruser=async(req, res)=>{
      const {name,password, email}=req.body;
      try {
        //checking user already exists
        const exists= await usermodel.findOne({email});
        if (exists){
            return res.json({success:false, message:"user Had Already Exists"})
        }
        //validating email formatting and strong password
        if(!validator.isEmail(email)){
             return res.json({success:false, message:"Please Inte Valid Email"})
        }
        if (password.length<4){
            return res.json({success:false, message:"password Must be greater than 8"})
        }

        //hashing password
        const salt= await bcrypt.genSalt(10)
        const hashedpassword= await bcrypt.hash(password,salt)
        const newuser= new usermodel({
            name:name,
            email:email,
            password:hashedpassword
        })

      const user= await newuser.save()
      const token= createtoken(user._id)
      res.json({success:true, token})

      } catch (error) {
        console.log(error);
        res.json({success:false, message:"error"})

      }
}

export{loginuser,registeruser}