import uploadCloudinary from '../config/cloudinary.js';
import User from '../models/userModel.js';
export const getCurrentUser = async (req,res)=>{
  try {
    const userId=req.userId;
    const user = await User.findById(userId).select('-password');
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({ user });
  } catch (error) {
    console.error("Error fetching user:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export const updateAssistant = async (req, res) => {
  try {
    const userId = req.userId;
    const { assistantName, imageUrl } = req.body;
    let assistantImage;
    
    if(req.file){
      try {
        assistantImage = await uploadCloudinary(req.file.path);
      } catch (uploadError) {
        console.error("Cloudinary upload failed:", uploadError.message);
        return res.status(500).json({ 
          message: "Image upload failed", 
          error: uploadError.message 
        });
      }
    } else {
      assistantImage = imageUrl;
    }
    
    const user = await User.findByIdAndUpdate(userId, { assistantName, assistantImage }, { new: true }).select('-password');
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({ user });
  } catch (error) {
    console.error("Error updating user:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};