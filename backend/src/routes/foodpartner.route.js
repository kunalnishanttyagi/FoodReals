// const express = require('express');
// const foodPartnerController = require("../controllers/food-partner.controller");
// const authMiddleware = require("../middlewares/auth.middleware");
import express from "express";
import foodPartnerController from "../controllers/foodpartner.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
const router = express.Router();


/* /api/food-partner/:id */
router.get("/:id",
    authMiddleware.authUserMiddleware,
    foodPartnerController.getFoodPartnerById)

    export default router;