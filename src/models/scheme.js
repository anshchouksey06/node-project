const mongoose =require("mongoose");
 const validator=require("validator");
const jwt=require("jsonwebtoken");
const bycript=require("bcrypt");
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
    
    age:{
        type:Number
    },  
    
    gender:{
        type:String
    },
},{
    timestamps:true,
});
          //==================GET TOKENS================
 userScheme.methods.getjwtTokens=async function(){
    const user=this;
    const token=await jwt.sign({_id:user.id},"Ansh@1234",{
     expiresIn:"1d"
    });
return token; 
 }

          //==================VALIDATE PASSWORD================
   
 userScheme.methods.validatePaswword=async function (UserInputPasword) {
    const user =this;
    const hashPssword=this.password;
    const isValidPassword=await bycript.compare(UserInputPasword,hashPssword);
    if(!isValidPassword){
        throw new Error("invalid credentials");
    }
     return isValidPassword;
    
 }


module.exports=mongoose.model("User",userScheme);

