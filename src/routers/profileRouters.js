

const express=require("express");
const profileRouters=express.Router();
const {isvalidProfileRequest} =require("../utils/isvalidProfileRequest.js")
const { userAuth } = require("../middlewares/userAuth.js");


// ========== Profile view  ===================
profileRouters.get("/user/profile/view", userAuth, async (req, res) => {
    try {
        res.send(req.user);

    } catch (err) {
        res.status(400).send(err.message);
    }
});

// ===========profile update=========
profileRouters.post("/user/profile/update",userAuth,async (req,res)=>{
  const user=req.user;
  const updateUser=req.body;
  try{
 if(!isvalidProfileRequest(req)){
  throw new Error("cannot update profle")
   }else{
     Object.keys(req.body).forEach((keys)=>{
      user[keys]=updateUser[keys];
   
   })
   await user.save()
      res.json({
        "message":"updated the user",
        "user":user
      })

   }
 
  }catch(err){
 res.status(400).send("ERROR:"+err.message)
  }
  
})


module.exports ={profileRouters};

