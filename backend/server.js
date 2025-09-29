// this is used to start server.


// do not need to require by same name as exported
// const { connect } = require('mongoose');
import mongoose from 'mongoose';

import dotenv from 'dotenv';
dotenv.config();
import app from './src/app.js';
// backend/index.js
import cors from "cors";



// only signle thing required to use environment variable
// require('dotenv').config();
// import dotenv by es6
import connectDB from './src/db/db.js';


// connect to database
// const connectDB=require('./src/db/db');
connectDB();


app.listen(3001,()=>{
    console.log("server started at port 3001");
})



