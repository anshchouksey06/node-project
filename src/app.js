require("dotenv").config();
const bcrypt=require("bcrypt")
const express = require("express");
const connectDB = require("./config/database");
const app = express();
const User=require("./models/scheme.js");
const { isSignUpvalid } = require("./utils/isSingUpValid.js");




app.use(express.json());


// ======= POST API  FOR SIGN UP ============

app.post("/signUp",async (req,res)=>{
  const {firstName,lastName,emailId,password}=req.body;
   try{
  // ----validate the user details----------
    isSignUpvalid(req);
   
    //----hashing the password----------------
    const hashPassword=await bcrypt.hash(password,10);
  


// ====creating the 1st instance of a user ======
 
     const user=new User({
       firstName,lastName,emailId,password:hashPassword
     });
 
    await user.save();

     res.send("sign up completed");
  }catch(err){
     res.status(404).send("errror"+err.message);
  }
});


//================POST API FOR SIGN IN ==========
app.post("/signin",async(req,res)=>{
  const {emailId,password}=req.body;

  try{
  // ------find the email in db-----------------
  const user=await User.findOne({emailId:emailId});
  if(!user){
    return res.status(400).send("invalid credentials");
  }
  // ---------checking the hashed password------------
  const isvalidPass=await bcrypt.compare(password,user.password)

  if(!isvalidPass){
    return  res.status(400).send("invalid credentials ");
  }
  res.send("user is valid");
  }catch(err){
    res.status(400).send(err.message);
  }
})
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
