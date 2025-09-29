// const express = require('express');
// const router = express.Router();
// const authController = require('../controllers/auth.controller');


import express from "express";
const router = express.Router();
import authController from "../controllers/auth.controller.js";
// callback function written for api call is known as controller



// Register route
router.post('/user/register', authController.registerUser);
router.post('/user/login',authController.loginUser);
router.post('/user/logout',authController.logoutUser);
router.post('/foodpartner/register', authController.registerFoodPartner);
router.post('/foodpartner/login',authController.loginFoodPartner);
router.post('/foodpartner/logout',authController.logoutFoodPartner);




export default router;