const express=require('express');
const app=express();
const connectDB=require("./db/db.js")
const middleware=require("./middleware.js")
const login =require("./models/models.js")
const jwt=require('jsonwebtoken')
connectDB();
app.use(express.json());
app.post("/api/register",async(req,res)=>{
    try{
         const{username,password,email,confirmpassword}=req.body;
         const exist=await login.findOne({email});
         if(exist){
            return res.status(400).send("user already existed")
         }
         if(password!=confirmpassword){
            res.status(400).send("match passwords")
         }
         const newuser=new login({
            username,
            password,
            email, 
            confirmpassword
         })
       const info=await newuser.save();
       res.send(info)

    }
    catch(e){
        res.send(e);
    }
})
app.post("/api/loginuser",async(req,res)=>{
       try{  
         const {email,password}=req.body;
          const exist=await login.findOne({email});
          if(!exist){
            res.status(400).send("user doesnt exist")
            }
            const payload ={
                user:{
                    id:exist.id
                }
            }
        jwt.sign(payload,"secretjwt",{expiresIn:"3h"},
            (err,token)=>{
                if(err){
                    throw err
                }
                return res.json({token})
            }

        )  

        }
       catch(e){
        res.send(e);
       }
        
          
})
app.get("/api/profile",middleware,async(req,res)=>{
    try{
         const exist=await login.findById(req.user.id);
         res.send(exist)
    }
    catch(e){
        res.send(e)
    }
})

app.listen(3000,()=>{
    console.log("connected successfully")
})