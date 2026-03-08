const User = require("../models/user.model");

// Get all users
const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password");

    res.json(users);
  } catch (error) {
    next(error);
  }
};

// Delete user
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json({
      message: "User deleted successfully",
    });
  } catch (error) {
    next(error)
  }
};

// Ban or unban user
const banUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    user.banned = !user.banned;

    await user.save();

    res.json({
      message: user.banned
        ? "User banned successfully"
        : "User unbanned successfully",
      user,
    });
  } catch (error) {
    next(error)
  }
};

module.exports = {
  getUsers,
  deleteUser,
  banUser,
};
