const mongoose=require('mongoose');
const loginschema=new mongoose.Schema({
    username:{
        type:String,
        requred:true
    },
    password:{
         type:String,
        requred:true
    },
    email:{
         type:String,
        requred:true
    },
    confirmpassword:{
         type:String,
        requred:true
    }

})
module.exports=new mongoose.model("login",loginschema)