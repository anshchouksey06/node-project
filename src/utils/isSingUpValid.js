 const validator=require("validator");
const isSignUpvalid=(req)=>{
    const {firstName ,lastName ,emailId,password}=req.body;
     if(firstName.length===0 || lastName.length===0){
          throw new Error("enter name");
     }
     else if(!validator.isEmail(emailId)){
        throw new Error("invalid email adddress");  
     }
     else if(!validator.isStrongPassword(password)){
              throw new Error("invalid credentials ");  
     }
}

module.exports={isSignUpvalid};