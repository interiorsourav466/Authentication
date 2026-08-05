const User = require("../models/studentModel");
const getAllUser = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
};
const updateUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        msg: "User not found",
      });
    }
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    user.role = req.body.role || user.role;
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
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        msg: "User not found",
      });
    }
    await user.deleteOne();

    res.json({
      msg: "User delete successfully",
      user,
    });
  } catch (error) {
    return res.status(401).json({
      error: error.message,
    });
  }
};

module.exports={
    getAllUser,
    deleteUser,
    updateUser
}
