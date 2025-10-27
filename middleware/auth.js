import jwt from "jsonwebtoken";

const auth = (req, res, next) => {
  try {
    // Get token from header
    const token = req.headers.authorization;

    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: "Access denied. No token provided." });
    }

    // Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    // Attach user info to request (optional but common)
    req.user = decoded;

    // Continue to the next middleware/controller
    next();

  } catch (error) {
    // Handle invalid/expired tokens
    return res.status(403).json({
      success: false,
      message: "Invalid or expired token",
      error: error.message,
    });
  }
};

export default auth;
