// const foodItemModel = require('../models/fooditem.model');
// const storageServices = require('../services/storage.services');
// import { v4 as uuid } from "uuid";
// import foodItemModel from '../models/fooditem.model.js';
import foodItemModel from '../models/fooditem.model.js';
import saveModel from '../models/save.model.js';
import likesModel from '../models/likes.model.js';
import storageServices from '../services/storage.services.js';
import { v4 as uuid } from "uuid";
async function addFoodItem(req, res) {
    console.log("hiii");
    try {
        console.log("req.file", req.file);
        console.log("req.body", req.body);
        console.log("byy");
        // Upload file to ImageKit
        const fileUploadResult = await storageServices.uploadFile(req.file.buffer, uuid());
        console.log("hii");
        console.log("fileUploadResult", fileUploadResult);

        // Example: Save food item to DB
        const foodItem = await foodItemModel.create({
            name: req.body.name,
            video: fileUploadResult.url,  // store video URL
            description: req.body.description,
            foodPartner: req.foodPartner._id,
        });

        // res.status(201).json({ message: "Food item added successfully", foodItem });
        res.status(201).json({ message: "Food item added successfully", foodItem });

    } catch (error) {
        console.error("Error in addFoodItem:", error);
        res.status(500).json({ error: "Failed to add food item" });
    }
}

async function getAllFoodItems(req, res) {

    const foodItems = await foodItemModel.find({});
    console.log("foodItems", foodItems);
    res.status(200).json({ message: "Food items retrieved successfully", foodItems });
}
async function likeFoodItem(req, res) {
    const {foodId}=req.body;
    console.log("foodId",foodId);
    const user=req.user;
    console.log("user",user);
    const alreadyLiked=await likesModel.findOne({userId:user._id,foodItemId:foodId});
    console.log("alreadyLiked",alreadyLiked);
    const foodItem=await foodItemModel.findById(foodId);
    console.log("foodItem",foodItem);
    if(alreadyLiked){
        console.log("alreadyLiked",alreadyLiked);
        // decrease like count by 1
        const decreasedLikeCount=await foodItemModel.findByIdAndUpdate(foodId,{$inc:{likeCount:-1}},{new:true});
        await likesModel.deleteOne({userId:user._id,foodItemId:foodId});
        const response={message:"like removed successfully",like:false};
        res.status(200).json(response);
        return;
    }
    console.log("not liked yet");
    const like=await likesModel.create({
        userId:req.user._id,
        foodItemId:foodId
     })
     console.log("tryign to increase lke count");
    // try to findby id and increase like count by 1
    const likingVideo=await foodItemModel.findByIdAndUpdate(foodId,{$inc:{likeCount:1}},{new:true});
     const response={message:"like added successfully",like:true};
     res.status(201).json(response);
}
const saveFoodItem=async (req,res)=>{
    const {foodId}=req.body;
    const user=req.user;
    const alreadySaved=await saveModel.findOne({userId:user._id,foodId:foodId});
    const foodItem=await foodItemModel.findById(foodId);
    console.log("foodItem",foodItem);
    console.log("alreadySaved",alreadySaved);
    // if(alreadySaved){ 
    if(alreadySaved){
        // foodItem.saveCount=Math.max(0,foodItem.saveCount-1);
        await saveModel.deleteOne({userId:user._id,foodId:foodId});
        res.status(200).json({message:"save removed successfully"},alreadySaved);
        return;
    }
    console.log(user._id,foodId);
    const save=await saveModel.create({
        userId:user._id,
        foodId:foodId
     })
        console.log("save",save);
        // foodItem.saveCount+=1;

     res.status(201).json({message:"save added successfully"},save);
}
async function getSaveFood(req, res) {

    const user = req.user;
    console.log("user", user);


    const savedFoods = await saveModel.find({ userId: user._id }).populate('foodId');
    console.log("savedFoods", savedFoods);
    if (!savedFoods || savedFoods.length === 0) {
        return res.status(404).json({ message: "No saved foods found" });
    }

    res.status(200).json({
        message: "Saved foods retrieved successfully",
        savedFoods
    });

}
export default {
  addFoodItem,
    saveFoodItem,
    getSaveFood,
    getAllFoodItems,
    likeFoodItem
}