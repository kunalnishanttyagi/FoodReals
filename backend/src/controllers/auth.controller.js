// const userModel=require('../models/user.model');
// const bcrypt=require('bcryptjs');
// const jwt=require('jsonwebtoken');
// const foodPartner=require('../models/foodpartner.model');

import userModel from '../models/user.model.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import foodPartner from '../models/foodpartner.model.js';




async function registerUser(req,res){
    
    const {fullName,email,password}=req.body;

    const isUserAlreadyPresent=await userModel.findOne({email});
    if(isUserAlreadyPresent){
        return res.status(400).json({message:"User already exists"});
    }

    const hashedPassword=await bcrypt.hash(password,10);
    // const newuser=await userModel.create({
    //     fullname:fullName,
    //     email:email,
    //     password:hashedPassword
    // })
    const newUser=await userModel.create({
        fullName:fullName,
        email:email,
        password:hashedPassword
    
    })

    const token=jwt.sign({id:newUser._id},process.env.JWT_SECRET)
    // console.log("token",token);


        // save these token in the cookie

    res.cookie("token", token, {
    httpOnly: false,  // JS can read
    secure: false,    // localhost
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  });




    res.status(201).json({message:"User registered successfully",user:{
        id:newUser._id,
        fullname:newUser.fullname,
        email:newUser.email,
    },token});
}


async function loginUser(req,res){
    const {email,password}=req.body;

    const userExists=await userModel.findOne({email});
    if(!userExists){
        return res.status(400).json({message:"Invalid email or password"});
        
    } 
    const isPasswordCorrect =await bcrypt.compare(password,userExists.password);
    if(!isPasswordCorrect){
        return res.status(400).json({message:"Invalid email or password"});
    }
    const token=jwt.sign({id:userExists._id},process.env.JWT_SECRET);
    res.cookie("token", token, {
    httpOnly: false,  // JS can read
    secure: false,    // localhost
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  });
    res.status(200).json({message:"Login successful",user:{
        id:userExists._id,
        fullname:userExists.fullname,
        email:userExists.email,
    },token});
}
async function logoutUser(req,res){
    res.clearCookie('token');
    res.status(200).json({message:"Logged out successfully"});
};



// writing function for food partner register and login and logout


async function registerFoodPartner(req,res){
    
    const {fullName,email,password,phone,address,businessName}=req.body;

    const isUserAlreadyPresent=await foodPartner.findOne({email});
    if(isUserAlreadyPresent){
        return res.status(400).json({message:"food partner already exists"});
    }

    const hashedPassword=await bcrypt.hash(password,10);
    // const newuser=await userModel.create({
    //     fullname:fullName,
    //     email:email,
    //     password:hashedPassword
    // })
    console.log("inside register food partner");
    const newFoodPartner=await foodPartner.create({
        fullName:fullName,
        email:email,
        password:hashedPassword,
        phone:phone,
        address:address,
        businessName:businessName
    
    })
    console.log("new food partner",newFoodPartner);

    const token=jwt.sign({id:newFoodPartner._id},process.env.JWT_SECRET)
    console.log("token",token);


        // save these token in the cookie
res.cookie("token", token, {
    httpOnly: false,  // JS can read
    secure: false,    // localhost
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  });
  console.log("Cookie set");




    res.status(201).json({message:"User registered successfully",user:{
        id:newFoodPartner._id,
        fullname:newFoodPartner.fullName,
        email:newFoodPartner.email,
        phone:newFoodPartner.phone,
        address:newFoodPartner.address,
        businessName:newFoodPartner.businessName
    },token});
}


async function loginFoodPartner(req,res){
    const {email,password}=req.body;

    const foodPartnerExists=await foodPartner.findOne({email});
    if(!foodPartnerExists){
        return res.status(400).json({message:"Invalid email or password"});
        
    } 
    const isPasswordCorrect =await bcrypt.compare(password,foodPartnerExists.password);
    if(!isPasswordCorrect){
        return res.status(400).json({message:"Invalid email or password"});
    }
    const token=jwt.sign({id:foodPartnerExists._id},process.env.JWT_SECRET);
    res.cookie("token", token, {
    httpOnly: false,  // JS can read
    secure: false,    // localhost
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  });
    res.status(200).json({message:"Login successful",user:{
        id:foodPartnerExists._id,
        fullname:foodPartnerExists.fullName,
        email:foodPartnerExists.email,
        phone:foodPartnerExists.phone,
        address:foodPartnerExists.address,
        businessName:foodPartnerExists.businessName
    },token});
}
async function logoutFoodPartner(req,res){  
    res.clearCookie('token');
    res.status(200).json({message:"Logged out successfully"});
};


export default {
  registerUser,
  loginUser,
  logoutUser,
  registerFoodPartner,
  loginFoodPartner,
  logoutFoodPartner
};
