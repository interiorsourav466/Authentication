const User = require("../models/studentModel");
const getProfile = (req, res) => {
  try {
    res.status(200).json(req.user);
  } catch (error) {
    return res.status(401).json({
      error: error.message,
    });
  }
};

const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({
        msg: "User not found",
      });
    }
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    await user.save();

    res.json({
      msg: "User updated",
      user,
    });
  } catch (error) {
    return res.status(401).json({
      error: error.message,
    });
  }
};
module.exports = {
  getProfile,
  updateProfile,
};
