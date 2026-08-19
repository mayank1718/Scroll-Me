const followModel = require("../models/follow.model");
const userModel = require("../models/user.model");
const mongoose = require("mongoose");

async function follow(req, res) {
  const followee = req.params.userId;
  const follower = req.user.userId;
  if (followee == follower) {
    return res.status(400).json({
      message: "you cannot follow yourself",
    });
  }
  const isFollow = await followModel.findOne({
    followee: followee,
    follower: follower,
  });
  if (isFollow) {
    return res.status(400).json({
      message: "already follow",
    });
  }
  const follow = await followModel.create({
    followee: followee,
    follower: follower,
  });

  res.status(200).json({
    message: `you are following ${followee}`,
    follow,
  });
}

async function getAllUsers(req, res) {
  const userId = req.user.userId;

  const users = await userModel
    .find({
      _id: { $ne: userId },
    })
    .select("username");

  const following = await followModel
    .find({
      follower: userId,
    })
    .populate("followee", "username");

  const followers = await followModel
    .find({
      followee: userId,
    })
    .populate("follower", "username");

  const followingIds = following.map((item) => item.followee._id.toString());

  const followerIds = followers.map((item) => item.follower._id.toString());

  const otherUsers = users.filter((user) => {
    const id = user._id.toString();
    return !followingIds.includes(id) && !followerIds.includes(id);
  });

  res.status(200).json({
    following,
    followers,
    otherUsers,
  });
}

async function unfollowUser(req, res) {
  const followee = req.params.userId;
  const follower = req.user.userId;

  const followData = await followModel
    .findOneAndDelete({
      followee: followee,
      follower: follower,
    })
    .populate("followee", "username");
  if (!followData) {
    return res.status(400).json({
      message: `you not follow ${req.followee.username}`,
    });
  }
  res.status(200).json({
    message: ` you unfollow ${followData.followee.username}`,
  });
}

module.exports = { follow, getAllUsers, unfollowUser };
