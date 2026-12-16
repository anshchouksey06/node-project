 
 const User=require("../models/scheme")
const jwt = require("jsonwebtoken")
const userAuth=async(req,res,next)=>{
  try{
      const {token}= req.cookies;
    if(!token){
        throw new Error("Login again");
    }
    const decordedMsg=await jwt.verify(token,"Ansh@1234");
   const  {_id}=decordedMsg;
   const user=await User.findById(_id);
   if(!user){
        throw new Error("invalid credentials");
    }
    req.user=user;
    next();
  }
  catch(err){
    return res.status(401).send("ERROR"+err.message);
  }

}
module.exports={userAuth};