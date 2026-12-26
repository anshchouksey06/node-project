const mongoose=require("mongoose");

 const connectionScheme=new mongoose.Schema({
    fromuserid:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User"
    },
    touserid:{
    type:mongoose.Schema.Types.ObjectId,
    required:true,
    ref:"User"
    },
    status:{
        type:String,
        enum:{
            values:["accepted","rejected","interested","ignored"],
            message:"values not allowed",
    },
}
 },{
    timestamps:true,
 })

 module.exports=mongoose.model("connectionRequestScheme",connectionScheme)

