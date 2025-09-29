// const foodPartner = require('../models/foodpartner.model');
// const jwt=require('jsonwebtoken');
import userModel from '../models/user.model.js';
import foodPartner from '../models/foodpartner.model.js';
import jwt from 'jsonwebtoken';
import express from 'express';
const app=express();
app.use((req, res, next) => {
  console.log("Request received in auth middleware");
  next();
});
function getCookie(document , name) {
    // have documet
  const cookieString = document.cookie;
  if (cookieString) {
    const cookies = cookieString.split(';');
    for (let i = 0; i < cookies.length; i++) {
      let cookie = cookies[i].trim();
      // Check if this cookie string begins with the name we want
      if (cookie.startsWith(name + '=')) {
        // Get the value part of the cookie
        const cookieValue = cookie.substring(name.length + 1);
        // Split the value by the dot and return the first part
        const firstPart = cookieValue.split('.')[0];
        return firstPart;
      }
    }
  }
  // If the loop finishes or there are no cookies, return null
  return null;
}
async function authFoodPartnerMiddleware(req,res,next){
    console.log("In authFoodPartnerMiddleware");

    const token=req.cookies.token;
    console.log("token",token);

    if(!token){
        return res.status(401).json({message:"Unauthorized"});
    }

    try{
        const decodedToken=jwt.verify(token,process.env.JWT_SECRET);
        // now decoded has data about the user
        // now check if user is food partner or not
        console.log("decodedToken",decodedToken);
        const isFoodPartner=await foodPartner.findOne({_id:decodedToken.id});
        console.log("isFoodPartner",isFoodPartner);

        if(!isFoodPartner){
            return res.status(401).json({message:"Unauthorized"});
        }
        req.foodPartner=isFoodPartner;
        console.log("isFoodPartner",isFoodPartner);
        next();

    }
    catch(err){
        return res.status(401).json({message:"Unauthorized"});
    }


}



async function authUserMiddleware(req, res, next) {

    const token = req.cookies.token;
    console.log("Token in authUserMiddleware:", token);
    if (!token) {
        return res.status(401).json({
            message: "Please login first"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        console.log("Decoded token:", decoded);
        console.log(decoded.id);
        const user = await userModel.findById(decoded.id);

        console.log("User:", user);
        req.user = user

        next()

    } catch (err) {

        return res.status(401).json({
            message: "Invalid token"
        })

    }

}




export default {
  authFoodPartnerMiddleware,
  authUserMiddleware
}