const userModel = require("../models/user.model");
const mongoose = require("mongoose");

async function validateUserId(req, res, next) {
  const { userId } = req.params;
  if (!mongoose.Types.ObjectId.isValid(userId)) {
    return res.status(400).json({
      message: "Invalid user id",
    });
  }
  const user = await userModel.findById(userId);
  if (!user) {
    return res.status(404).json({
      message: "user not found",
    });
  }

  req.followee = user;
  next();
}
module.exports = { validateUserId };
