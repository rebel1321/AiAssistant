import uploadCloudinary from '../config/cloudinary.js';
import geminiResponse from '../gemini.js';
import User from '../models/userModel.js';
import moment from 'moment';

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

export const askToAssistant=async(req,res)=>{
  try {
    const {command} = req.body
    const user =await User.findById(req.userId).select('-password');
    user.history.push(command)
    user.save()
    const userName = user.name 
    const assistantName = user.assistantName;

    const response = await geminiResponse(command, assistantName, userName);
    const jsonMatch = response.match(/{[\s\S]*}/);
    if (!jsonMatch) {
      return res.status(500).json({ message: "Invalid response from assistant" });
    }
    const gemResult = JSON.parse(jsonMatch[0]);
    const type = gemResult.type;
    switch(type){
      
      case 'get_date':
        return res.json({
          type,
          userInput: gemResult.userInput,
          response:`current date is ${moment().format("YYYY-MM-DD")}`
        });
      case 'get_time':
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: `current time is ${moment().format("hh:mm A")}`
        });
      case 'get_day':
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: `today is ${moment().format("dddd")}`
        });
      case 'get_month':
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: `current month is ${moment().format("MMMM")}`
        });
      case 'general':
      case 'google_search':
      case 'youtube_search':
      case 'youtube_play':
      case 'calculator_open':
      case 'instagram_open':
      case 'facebook_open':
      case 'weather_show':
        return res.json({
          type,
          userInput: gemResult.userInput,
          response: gemResult.response
        });
      default:
        return res.status(400).json({ message: "Unknown command type" });
    }
  } catch (error) {
    console.error("Error asking assistant:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}