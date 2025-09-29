// const ImageKit = require("imagekit");
import ImageKit from "imagekit";
 import dotenv from 'dotenv';
dotenv.config();
const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});
// console.log("imagekit",imagekit);
async function uploadFile(file, fileName) {
    const result = await imagekit.upload({
        file: file, // required
        fileName: fileName, // required
    })
    return result; // Return the URL of the uploaded file
}
export default {
    uploadFile  
}