// const express = require('express');
// const foodController=require('../controllers/food.controller');
// const authMiddleware=require('../middlewares/auth.middleware');
// const router=express.Router();
import express from "express";
import foodController from "../controllers/food.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
const router=express.Router();

const app=express();
app.use((req, res, next) => {
  console.log("Request received in food routes");
  next();
});
// this is used because we are uploading a video due to which 
// express cannot parse the form data so it is showing undefined
// so we are using multer to parse the form data
import multer from "multer";
const upload=multer({
    storage:multer.memoryStorage(),
})
// this is /api/food/   this is post request

// this should be protected route only food partner can add food item
// now first the request will go to authFoodPartnerMiddleware if it calls next() then it will go to addFoodItem controller  and it has also added foodPartner in req object
// write name of upload.single as same as in frontend form data key
// const app=express();

// app.use((req, res, next) => {
//   console.log("Request received in food routes");
//   next();
// });
router.post('/create',authMiddleware.authFoodPartnerMiddleware, upload.single("video") ,  foodController.addFoodItem);


router.get('/',authMiddleware.authUserMiddleware,foodController.getAllFoodItems);
router.post('/save',authMiddleware.authUserMiddleware, foodController.saveFoodItem);
router.post('/like',authMiddleware.authUserMiddleware, foodController.likeFoodItem);
router.get('/getSavedFood',authMiddleware.authUserMiddleware, foodController.getSaveFood);

export default router;

