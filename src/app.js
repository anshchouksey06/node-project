require("dotenv").config();

const express = require("express");
const connectDB = require("./config/database");
const app = express();
const User=require("./models/scheme.js");




app.use(express.json());


// ======= POST API ============
app.post("/user",async (req,res)=>{

// ====creating the 1st instance of a user ======

     const user=new User(req.body);
  try{
    await user.save();
     res.send("send our 1 dynamic data");
  }catch{
     res.send("errror")
  }
});


// === GET API====
app.get('/user', async (req,res)=>{
  
  const email=req.body.emailId;
  try{
    const userInfo=  await User.find({emailId:email});
  if(userInfo.length===0){
    res.status(404).send("no info of user");
  }else{
    res.send(userInfo);
  }
  }catch(err){
  res.status(404).send(err);
  }
  console.log("succesuffly did get api");
  

})
  // === DELETE API=====
app.delete("/user",async (req,res)=>{
const userId=req.body.userId;

try{
     await User.findByIdAndDelete(userId);
        res.send("sussefully deleted");
}catch(err){
  res.status(404).send(err);
}
    
    console.log("deleted");
})

//======UPDATE API============

app.patch("/user",async (req,res)=>{
  const userId=req.body.id;
   const data =req.body.data;
   
   try{
   const userUpdation=await  User.findByIdAndUpdate(userId,data);
       if(!userUpdation){
        res.status(404).send("not a user");

       }else{
    res.send("sussefully updated");

       }
   }
   catch(err){
res.status(404).send(err);
   }
   console.log("sussefully did update api ");

})


 //====== MONGO DB CONNECTION =====
connectDB()
  .then(() => {
    app.listen(2300, () => {
      console.log("hello  creating the server");
    });
  })
  .catch((err) => {
    console.error("Database connection failed:", err.message);
    process.exit(1);
  });
