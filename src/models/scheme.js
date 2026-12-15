const mongoose =require("mongoose");


const userScheme= new mongoose.Schema({
    firstName :{
        type:String,
        minlength:3,
        required:true,
        lowercase:true,
        maxlength:20,

    },
      lastName :{
        type:String,
          minlength:true,
       
        lowercase:true,
        maxlength:20,
    }, 
    
    emailId :{
        type:String,
         unique:true,
        required:true,
        lowercase:true,
        maxlength:20,
        validate(value){
            
        }
    }, 
    
    age :{
        type:Number
    },  
    
    gender :{
        type:String
    },
});

module.exports=mongoose.model("User",userScheme);