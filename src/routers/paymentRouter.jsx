
// const express=require("express");
// const { userAuth } = require("../middlewares/userAuth");
// const paymentRouter=express.Router();
// const Razorpay=require("../utils/RazorPay");

// const order= paymentRouter.post("/user/paymenet",userAuth,async (req,res)=>{
//  try{
//     const options = {
//             amount: 50000, // ₹500 (amount in paise)
//             currency: "INR",
//             receipt: "receipt_001",
//         };
//         const order=await Razorpay.orders.create(options);
//           res.json({
//             success: true,
//             order,
//             key: process.env.RAZORPAY_KEY_ID,
//         });


//  }catch(err){
//  res.send(err.message);
//  }
// })
// module.exports={paymentRouter}