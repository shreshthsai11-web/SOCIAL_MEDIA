const express=require("express");

const bcrypt=require("bcryptjs");

const jwt=require("jsonwebtoken");

const User=require("../models/User");

const router=express.Router();

router.post("/register",async(req,res)=>{

const {name,email,password}=req.body;

const hash=await bcrypt.hash(password,10);

const user=new User({

name,

email,

password:hash

});

await user.save();

res.json({

message:"Registration Successful"

});

});

router.post("/login",async(req,res)=>{

const {email,password}=req.body;

const user=await User.findOne({email});

if(!user){

return res.status(400).json({

message:"User Not Found"

});

}

const valid=await bcrypt.compare(password,user.password);

if(!valid){

return res.status(400).json({

message:"Wrong Password"

});

}

const token=jwt.sign({

id:user._id

},

"secretkey");

res.json({

token

});

});

module.exports=router;