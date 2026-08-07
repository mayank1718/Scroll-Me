const mongoose = require("mongoose");

const reelSchema = new mongoose.Schema(
  {
    reelUrl: {
      type: String,
      required: true,
    },
    caption: {
      type: String,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },
  },
  { timestamps: true },
);

const reelModel = mongoose.model("reels", reelSchema);

module.exports = reelModel;
