const express=require("express");
const { userAuth } = require("../middlewares/userAuth");
const connectionRequest = require("../models/connectionRequestscheme");
const userConnectionRouter=express.Router();
const User=require("../models/scheme");
        // ===================VIEW REQUESTED LIST API===========================
 userConnectionRouter.get("/user/view/request",
    userAuth,
    async (req,res)=>{
       try{
          const user=req.user;
         const seeConnectioRequest= await connectionRequest.find({
            touserid:user._id,
            status:"interested",
         }).populate(
            "fromuserid",
             ["firstName","lastName","age","gender","photoUrl","about","skills"]
            
         );
         res.json({
            message:"send data successfully",
            seeConnectioRequest,
         })
       }
       catch(err){
            res.status(404).json({
                message:"invalid data asked "+err,
            })
       }
    }
 )
     
       // ========================CONNECTED PEOPLE LIST ==========================
userConnectionRouter.get("/user/view/accepted",
    userAuth,
    async (req,res)=>{
        try{
             const user=req.user;
         const findUser=await connectionRequest.find({
            $or:[
                {touserid:user._id,status:"accepted"},
                {fromuserid:user._id,status:"accepted"},

            ],
         }).populate("fromuserid",["firstName","lastName","age"]).populate("touserid",["firstName","lastName","age"]);
       const data= findUser.map((rows)=>{
                if(rows.fromuserid.toString()===user._id.toString()){
                  return  rows.touserid
                }
                return rows.fromuserid;
       })
         
       
       
       res.json({
            message:"succefully received accepted list ",
            data:data,
          })
        }catch(err){
            res.status(404).send("ERROR",err);
        }
    }
)
       // ==================================================
       //              FEED API
       // ==================================================
 userConnectionRouter.get("/user/feed",
 userAuth,
 async (req,res)=>{
   try{

      const page=parseInt(req.query.page) || 1;
      const limit=parseInt(req.query.limit) || 10;
       const skipLimit=(page-1)*limit;
     const user=req.user;
   const notAllowPeople= await connectionRequest.find({
      $or:[
         {touserid:req.user._id},
         {fromuserid:req.user._id},
      ],
   }).select("touserid fromuserid");


   const hideThePeople=new Set();

notAllowPeople.forEach((req)=>{
  hideThePeople.add(req.fromuserid.toString());
  hideThePeople.add(req.touserid.toString());
})

const feed=await User.find({
   $and:[
     { _id:{$nin:Array.from(hideThePeople)}},
     {_id:{$ne:user._id}},
      ]
}).select("firstName lastName age gender photoUrl about skills").skip(skipLimit).limit(limit);
   res.json({
      message:"sussefully sended data",
      data:feed,
   })
   }catch(err){
      res.status(400).send("ERROR: "+ err);
   }
  
 }
 )
 module.exports={
    userConnectionRouter
 };