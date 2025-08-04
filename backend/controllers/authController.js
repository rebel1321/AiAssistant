import generateToken from "../config/token.js";
import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
export const signUp =async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({ message: "Email already exists" });
    }
    if(password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters long" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    // Create a new user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    const token=await generateToken(user._id);
    res.cookie("token", token,{
      httpOnly: true,
      maxAge:7*24*60*60*1000,
      sameSite:"strict",
      secure:false
    });
    return res.status(201).json({ message: "User created successfully",user });
  } catch (error) {
    console.error("Error creating user:", error);
    return res.status(500).json({ message: "Signup error" });
  }
}
export const login =async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "email does not exist" });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    const token=await generateToken(user._id);
    res.cookie("token", token,{
      httpOnly: true,
      maxAge:7*24*60*60*1000,
      sameSite:"strict",
      secure:false
    });
    return res.status(200).json({ message: "Login successful", user });
  } catch (error) {
    console.error("Error logging in:", error);
    return res.status(500).json({ message: "Login error" });
  }
}
export const logout =async (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    console.error("Error logging out:", error);
    return res.status(500).json({ message: "Logout error" });
  }
}

