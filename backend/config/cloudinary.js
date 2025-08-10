import {v2 as cloudinary} from 'cloudinary';
import fs from 'fs';

const uploadCloudinary = async (filePath) => {
    cloudinary.config({ 
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
        api_key: process.env.CLOUDINARY_API_KEY, 
        api_secret: process.env.CLOUDINARY_API_SECRET
    });
    
    try {
        // Check if file exists before trying to upload
        if (!fs.existsSync(filePath)) {
            throw new Error(`File not found: ${filePath}`);
        }
        
        const result = await cloudinary.uploader.upload(filePath);
        
        // Delete the file after successful upload
        try {
            fs.unlinkSync(filePath);
        } catch (deleteError) {
            console.warn("Warning: Could not delete local file:", deleteError.message);
        }
        
        return result.secure_url;
    } catch (error) {
        // Only try to delete if file exists
        try {
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        } catch (deleteError) {
            console.warn("Warning: Could not delete local file after error:", deleteError.message);
        }
        
        console.error("Cloudinary upload error:", error);
        throw new Error(`Cloudinary upload failed: ${error.message}`);
    }
};

export default uploadCloudinary;
