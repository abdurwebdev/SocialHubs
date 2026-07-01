import mongoose from "mongoose";
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema({
  fullName:{
    type:String,
    trim:true
  },
  userName:{
    type:String,
    trim:true,
    lowercase:true,
    required:[true,"Username is required."]
  },
  email:{
    type:String,
    required:[true,"Email is Required."],
    trim:true,
    lowercase:true
  },
  password:{
    type:String,
    required:[true,"Password is required."],
    select:false
  },
  bio:{
    type:String,
    trim:true,
    default:''
  },
  profilePicture:{
    type:String,
    default:'./profile.jpg'
  },
  isVerified:{
    type:Boolean,
    default:false
  },
  accountVerified:{
    type:Boolean,
    default:false
  },
  privateAccount:{
    type:Boolean,
    default:false
  },
  isActive:{
    type:Boolean,
    default:false,
  },
  followersCount:{
    type:Number,
    default:0,
    min:0
  },
  followingCount:{
    type:Number,
    default:0,
    min:0
  },
  postCount:{
    type:Number,
    default:0,
    min:0
  },
  lastSeen:{
    type:Date,
    default:null
  }
},{timestamps:true})

//indexes

userSchema.index({email:1});
userSchema.index({userName:1});
userSchema.index({createdAt:-1});

//
// instance Method
//

userSchema.methods.getPublicProfile = function(){
  return{
    id:this._id,
    fullName:this.fullName,
    userName:this.userName,
    email:this.email,
    bio:this.bio,
    followersCount:this.followersCount,
    followingCount:this.followingCount,
    postCount:this.postCount,
    lastSeen:this.lastSeen,
    isVerified:this.isVerified
  }
}

userSchema.methods.comparePassword = async function (candidatePassword){
  return bcrypt.compare(candidatePassword,this.password);
}

//
// statics
//

userSchema.statics.findByEmail = function(email){
  return this.findOne({email:email.toLowerCase()})
}

userSchema.statics.findByUsername = function(userName){
  return this.findOne({userName:userName.toLowerCase()});
}





export const userModel = mongoose.model("user",userSchema)