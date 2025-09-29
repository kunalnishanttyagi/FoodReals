// const mongoose = require('mongoose');
// 
import mongoose from 'mongoose';



// create how my user will look like
const userSchema=new mongoose.Schema({
    fullName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },

},{timestamps:true}
)

const userModel=mongoose.model("user",userSchema);
export default userModel;