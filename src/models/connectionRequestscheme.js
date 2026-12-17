

const mongoose=require("mongoose");
 const connectionScheme=new mongoose.Schema({
    fromuserid:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
    },
    touserid:{
    type:mongoose.Schema.Types.ObjectId,
    required:true,
    },
    status:{
        type:String,
        enum:{
            values:["accepted","rejected","intrested","ignored"],
            message:"values not allowed",
    },
}
 },{
    timestamps:true,
 })

 module.exports=mongoose.model("connectionRequestScheme",connectionScheme)

