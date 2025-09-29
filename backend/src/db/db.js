// const mongoose = require('mongoose');
import mongoose from 'mongoose';
// connect to mongodb
// use environment variable to hide sensitive data
async function connectDB(){
    console.log("MONGO_URI",process.env.MONGO_URI);
    await mongoose.connect(process.env.MONGO_URI).then(()=>{
        console.log("connected to mongodb");
    }).catch((err)=>{
        console.log("error connecting to mongodb",err);
    })
}

export default connectDB;