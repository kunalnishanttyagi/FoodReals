// const mongoose = require('mongoose');
import mongoose from 'mongoose';
const foodPartnerSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
    },
    businessName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,

    },
    phone: {
        type: String,
        required: true,
        unique: true,
    },
    address: {
        type: String,
        required: true
    },
},{timestamps: true});
const foodPartnerModel = mongoose.model('foodPartner', foodPartnerSchema);

export default foodPartnerModel;