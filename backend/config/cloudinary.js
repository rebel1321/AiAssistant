import {v2 as cloudinary} from 'cloudinary';
import fs from 'fs';
const uploadCloudinary = async (filePath) => {
  cloudinary.config({ 
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
        api_key: process.env.CLOUDINARY_API_KEY, 
        api_secret: process.env.CLOUDINARY_API_SECRET
    });
    try {
      const result = await cloudinary.uploader.upload(filePath);
      fs.unlinkSync(filePath); // Delete the file after upload
      return result.secure_url;
    } catch (error) {
        fs.unlinkSync(filePath);
        console.error("Cloudinary upload error:", error);
        return res.status(500).json({message:"cloudinary error"})
      
    }
};
export default uploadCloudinary;
