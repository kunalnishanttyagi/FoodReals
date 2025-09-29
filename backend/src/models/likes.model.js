import mongoose from 'mongoose';

const likesSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true
    },
    foodItemId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'foodItem',
        required:true
    }
},{timestamps:true});
const likesModel = mongoose.model('likes', likesSchema);
export default likesModel;