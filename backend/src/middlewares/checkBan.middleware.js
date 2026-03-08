const User = require("../models/user.model");

const checkBan = async (req, res, next) => {
  try {

    const user = await User.findById(req.user._id);

    if (user.banned) {
      return res.status(403).json({
        message: "Your account has been banned"
      });
    }

    next();

  } catch (error) {
    res.status(500).json({
      message: "Error checking ban status"
    });
  }
};

module.exports = checkBan;