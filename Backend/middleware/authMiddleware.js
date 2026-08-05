const jwt = require("jsonwebtoken");
const User = require("../models/studentModel");

const authMiddleware = async (req, res, next) => {
  try {
    let token;
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }
    if (!token) {
      return res.status(401).json({
        msg: "No token, Authorizarion denied",
      });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");
    if (!req.user) {
      return res.status(404).json({
        msg: "User not found",
      });
    }
    next();
  } catch (error) {
    return res.status(401).json({
      msg: "Invalid or Expired Token",
    });
  }
};
module.exports = authMiddleware;
