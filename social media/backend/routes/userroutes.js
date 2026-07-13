const express=require("express");

const User=require("../models/User");

const auth=require("../middleware/auth");

const router=express.Router();

router.get("/profile",auth,async(req,res)=>{

const user=await User.findById(req.user.id);

res.json(user);

});

router.put("/profile",auth,async(req,res)=>{

const user=await User.findByIdAndUpdate(

req.user.id,

req.body,

{

new:true

}

);

res.json(user);

});

module.exports=router;
router.post("/follow/:id",auth,async(req,res)=>{

const me=await User.findById(req.user.id);

const other=await User.findById(req.params.id);

if(!me.following.includes(other._id)){

me.following.push(other._id);

other.followers.push(me._id);

}

await me.save();

await other.save();

res.json({

message:"Followed"

});

});

router.get("/search/:name", async (req, res) => {

    const users = await User.find({

        name: {
            $regex: req.params.name,
            $options: "i"
        }

    });

    res.json(users);

});