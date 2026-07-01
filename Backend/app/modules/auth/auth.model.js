import mongoose from "mongoose";

const authSchema = new mongoose.Schema({
  userName:{
    type:String,
    trim:true,
    required:[true,"username is required."]
  },
  email:{
    type:String,
    trim:true,
    required:[true,"email is required."]
  },
  password:{
    type:String,
    select:false
  }
})

export const authModel = mongoose.model("auth",authSchema);