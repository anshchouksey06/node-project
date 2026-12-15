const mongoose =require("mongoose");
 const validator=require("validator");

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
          minlength:3,
       
        lowercase:true,
        maxlength:20,
    }, 
    
  emailId: {
    type: String,
    unique: true,
    required: true,
    lowercase: true,
    trim: true,

    validate: {
        validator: function(value) {
            return validator.isEmail(value);
        },
        message: "Email is not valid: {VALUE}"
    }
},
 password :{
        type:String,
        required:true,
        unique:true,
        trim:true,
    },  
    
    age :{
        type:Number
    },  
    
    gender :{
        type:String
    },
});

module.exports=mongoose.model("User",userScheme);