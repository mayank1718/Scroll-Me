const likeModel = require("../models/like.model");
const reelModel = require("../models/poster.model");
const storageService = require("../services/storage.services");

async function createReel(req, res) {
  const reelData = req.file;
  const { caption } = req.body;
  const userId = req.user.userId;
  const reelFile = await storageService.uploadReel({
    buffer: reelData.buffer,
    filename: reelData.originalname + ".mp4",
    foalder: "/marco1718/reels",
  });

  const reel = await reelModel.create({
    reelUrl: reelFile.url,
    caption,
    userId,
  });

  res.status(200).json({
    message: "reel uploaded",
    reel,
  });
}

async function getReel(req, res) {
  const reels = await reelModel
    .find({})
    .populate("userId", "username")
    .sort({ createdAt: -1 });

  if (!reels) {
    return res.status(404).json({
      message: "reel not found",
    });
  }

  res.status(200).json({
    message: "reels fetched successfully ",
    reels,
  });
}

async function getReelDetails(req, res) {
  const userId = req.user.userId;
  const reelId = req.params.reelId;
  const reel = await reelModel.findById(reelId);
  if (!reel) {
    return res.status(404).json({
      message: "reel not found",
    });
  }
  const isValidUser = reel.userId.toString() == userId;
  if (!isValidUser) {
    return res.status(401).json({
      message: "forbidden error",
    });
  }
  res.status(200).json({
    message: "reel details fetched",
    reel,
  });
}

async function getMyReel(req, res) {
  const userId = req.user.userId;
  const myReel = await reelModel.find({ userId });
  if (!myReel) {
    return res.status(400).json({
      message: "reel not found",
    });
  }
  res.status(200).json({
    message: "reel fetched successfully",
    myReel,
  });
}

async function likeReel(req, res) {
  const reelId = req.params.reelId;
  const user = req.user.userId;
  const reel = await reelModel.findById(reelId);
  if (!reel) {
    return res.status(404).json({
      message: "reel not found",
    });
  }
  await likeModel.create({
    user: user,
    reel: reelId,
  });
  return res.status(200).json({
    message: "reel liked successfully",
  });
}

async function unlikeReel(req, res) {
  const userId = req.user.userId;
  const reelId = req.params.reelId;
  const isLiked = await likeModel.findOne({ user: userId, reel: reelId });

  if (!isLiked) {
    return res.status(400).json({
      message: "post did't like",
    });
  }
  await likeModel.findOneAndDelete({ _id: isLiked._id });
  return res.status(200).json({
    message: "post unliked",
  });
}

async function getFeed(req, res) {
  const user = req.user;
  const reels = await reelModel.find().lean();
  const result = await Promise.all(
    reels.map(async (reel) => {
      const isLiked = await likeModel.findOne({
        user: user.id,
        reel: reel._id,
      });
      reel.isLiked = Boolean(isLiked);
      return reel;
    }),
  );
  res.status(200).json({
    message: "posts fetched successful",
    result,
  });
}

module.exports = {
  createReel,
  getReel,
  getReelDetails,
  getMyReel,
  likeReel,
  unlikeReel,
  getFeed,
};
