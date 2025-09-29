// const foodPartnerModel = require('../models/foodpartner.model');
// const foodModel = require('../models/food.model');
import foodPartnerModel from '../models/foodpartner.model.js';
import foodModel from '../models/fooditem.model.js';
async function getFoodPartnerById(req, res) {

    const foodPartnerId = req.params.id;
    console.log("foodPartnerId", foodPartnerId);

    const foodPartner = await foodPartnerModel.findById(foodPartnerId)
    const foodItemsByFoodPartner = await foodModel.find({ foodPartner: foodPartnerId })
    console.log("foodItemsByFoodPartner", foodItemsByFoodPartner);
    if (!foodPartner) {
        return res.status(404).json({ message: "Food partner not found" });
    }

    res.status(200).json({
        message: "Food partner retrieved successfully",
        foodPartner: {
            ...foodPartner.toObject(),
            foodItems: foodItemsByFoodPartner
        }

    });
}

export default {
    getFoodPartnerById
}