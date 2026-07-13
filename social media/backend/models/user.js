const mongoose=require("mongoose");

const UserSchema=new mongoose.Schema({

name:String,

email:{

type:String,

unique:true

},

password:String,

bio:{

type:String,

default:""

},

profileImage:{

type:String,

default:"profile.png"

},

followers:[{

type:mongoose.Schema.Types.ObjectId,

ref:"User"

}],

following:[{

type:mongoose.Schema.Types.ObjectId,

ref:"User"

}]

});

module.exports=mongoose.model("User",UserSchema);