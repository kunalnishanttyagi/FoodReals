// const mongoose = require('mongoose');
// const foodPartner = require('./foodpartner.model');
import mongoose from 'mongoose';
import foodPartner from './foodpartner.model.js';
const foodItemSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    video:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    foodPartner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'foodPartner'
    },
    likeCount:{
        type:Number,
        default:0
    }
},{timestamps:true})


// storing the id of users who liked the food item in the likes array
// is necessary but it is not efficent because a signle video may get liked by multiple users
// so we need to store the likes in a seperate collection


const foodModel = mongoose.model('foodItem', foodItemSchema);
export default foodModel;