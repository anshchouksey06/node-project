

const isvalidProfileRequest=(req)=>{
const cannotUpdateFields=["password","emailId"];
const isUpdateValid=Object.keys(req.body).every((field)=>
    !cannotUpdateFields.includes(field));
return isUpdateValid;
}

module.exports={isvalidProfileRequest};