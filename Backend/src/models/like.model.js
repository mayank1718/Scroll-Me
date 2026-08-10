const mongoose = require("mongoose");

const likeSchema = new mongoose.Schema(
  {
    user: {
      ref: "users",
      type: mongoose.Schema.Types.ObjectId,
      required: [true, "user is required for like post"],
    },
    reel: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "reels",
    },
  },
  { timestamps: true },
);
likeSchema.index({ reel: 1, user: 1 }, { unique: true });


const likeModel = mongoose.model("likes", likeSchema);

module.exports = likeModel;
