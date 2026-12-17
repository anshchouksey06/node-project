
const express=require("express");
const { userAuth } = require("../middlewares/userAuth");
const changePasswordRoute=express.Router;
changePasswordRoute.post("/user/update/password"
    ,userAuth,
    async (req,res)=>{
    
      
    

})