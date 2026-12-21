const User=require("../models/scheme")
const express=require("express");
const bcrypt = require("bcrypt");
const { userAuth } = require("../middlewares/userAuth");
const changePasswordRoute=express.Router()
changePasswordRoute.post("/user/update/password"
    ,userAuth,
    async (req,res)=>{
    try{
        const user=req.user;
    const {password,newpassword}=req.body;
     //  only passwords should be sended......
     if(User.keys(req.body)!==2 || !password || !newpassword){
         throw new Error("Not a valid request ");
     }
 // Not a Valid Password......
     const isvalidPass=await user.validatePassword(password);
    
     if(!isvalidPass){
        throw new Error("Not a valid password");
     }
        const newhashPassword = await bcrypt.hash(newpassword, 10);
        user.password=newhashPassword
        await user.save();
        const newToken=await user.getjwtTokens();
        res.cookie("tokens",newToken);

      res.json({
        message:"succefully created new password",
      })
      
      
    
    }
    catch(err){
        res.status(400).send(err.message);
    }
})

module.exports={changePasswordRoute}