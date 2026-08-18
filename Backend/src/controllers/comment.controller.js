const commentModel = require("../models/comment.model");
const reelModel = require("../models/poster.model");

async function createComment(req, res) {
  const { text } = req.body;
  const reelId = req.params.reelId;
  const user = req.user.userId;
  const reel = await reelModel.findOne({ _id: reelId });
  if (!reel) {
    return res.status(404).json({
      message: "reel not found",
    });
  }
  const result = await commentModel.create({
    reel: reelId,
    user: user,
    text,
  });

  const comment = await result.populate("user", "username");

  res.status(200).json({
    message: "comment send successfully",
    comment,
  });
}

async function getComment(req, res) {
  const reelId = req.params.reelId;
  const reel = await reelModel.findOne({ _id: reelId });
  if (!reel) {
    return res.status(404).json({
      message: "reel not found",
    });
  }
  const comment = await commentModel
    .find({ reel: reelId })
    .populate("user", "username");
  if (!comment) {
    return res.status(404).json({
      message: "no comment yet",
    });
  }
  res.status(200).json({
    message: "comment fetched successfully",
    comment,
  });
}

module.exports = { createComment, getComment };
