const express=require("express");
const { userAuth } = require("../middlewares/userAuth");
const RequestRouters=express.Router();
const User =require("../models/scheme.js");
const connectionRequestScheme=require("../models/connectionRequestscheme")
          //=============== SEND REQUEST OR IGNORE  API========================
RequestRouters.post("/user/send/:status/:touserid",
    userAuth,
    async (req,res)=>{
        console.log("this is the debug api ");
        const touserid=req.params.touserid;
        const fromuserid=req.user._id;
        const status=req.params.status;




        try{

            // all edge caes ................
            // 1) if user dont exist ....
    const checkuserid=await User.findById(fromuserid);
    const checkfromuserid=await User.findById(touserid);
    if(!checkfromuserid || !checkuserid){
        throw new Error("wrong id. access ");

    }
    //2) only  or ignored interested......
    const allowedSatus=["ignored","interested"];
    if(!allowedSatus.includes(status)){
        throw new Error("wrong status send ");
 
    }





   console.log("========== DEBUG ==========");

console.log("Logged-in User ID:",
    req.user._id.toString()
);

console.log("Receiver ID:",
    req.params.touserid
);

console.log("Are IDs matching?",
    req.params.touserid === req.user._id.toString()
);

console.log("===========================");
    // 3) send to your self.......  

    if(touserid===fromuserid.toString()){
           throw new Error("cannot send to your self  ");

    }

// 4)  if you already exist request
const isConnctionRequestSend=await  connectionRequestScheme.findOne({
    $or:[
        {fromuserid,touserid},
        {touserid:fromuserid,fromuserid:touserid},

    ]
})
  if(isConnctionRequestSend){
     throw new Error("cannot send  already sended");
  }
   // logic of sending the scheme .......
   const sendConnectionRequest=new  connectionRequestScheme({
    fromuserid,
    touserid,
    status,
   });
   const data=await  sendConnectionRequest.save();
         res.status(200).json({
            message:"connection request send ",
            data,
         });

        }
        catch(err){
         res.status(404).send("ERROR:"+err);
        }
    })

    //==================== REVIEW REQUESTED LIST API ========================
    RequestRouters.post("/user/review/:status/:senderid",
        userAuth,
        async (req,res)=>{
            try{
             const logggedInUser=req.user;
            const{senderid:gotsenderid,status}=req.params;
            const senderid=gotsenderid.trim();

            // check validate.....
            const validUser=await connectionRequestScheme.findOne({
                fromuserid:senderid,
                touserid:logggedInUser._id,
                status:"interested",

            })
            if(!validUser){
                throw new Error("this is not a valid user");

            }
 
            // check valid status.....
             const validStaus=["accepted","rejected"];
           if(!validStaus.includes(status)){
                throw new Error("wrong status");
            }
          
          validUser.status=status;
         const data= await validUser.save();
         res.json({
        message:"suucessfully reviewed profile",
        data
         })
            }catch(err){
                res.status(400).send("ERROR :" + err)
            }
            
        }
    )
module.exports={RequestRouters};