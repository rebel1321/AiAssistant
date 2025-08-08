import jwt from 'jsonwebtoken';
const isAuth=async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(400).json({ message: "token not found" });
    }

    // Verify the token (assuming you have a function to do this)
    const verifyToken = await jwt.verify(token, process.env.JWT_SECRET);
    if (!verifyToken) {
      return res.status(401).json({ message: "Invalid token" });
    }

    // Attach user information to the request object
    req.userId = verifyToken.userId;
    next();
  } catch (error) {
    console.error("Authentication error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export default isAuth;