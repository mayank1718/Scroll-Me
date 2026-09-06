const mongoose = require("mongoose");
const userModel = require("../models/user.model");
const reelModel = require("../models/poster.model");
const followModel = require("../models/follow.model");

const getOtherUserData = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "invalid user id",
      });
    }

    const user = await userModel.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "user not found",
      });
    }

    const reels = await reelModel.find({ userId });

    const followings = await followModel.find({ follower: userId });

    const followers = await followModel.find({ followee: userId });

    return res.status(200).json({
      message: "other user data fetched successfully",
      data: {
        user,
        reels,
        followingsCount: followings.length,
        followersCount: followers.length,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: "failed to fetch user data",
      error: error.message,
    });
  }
};

module.exports = { getOtherUserData };
