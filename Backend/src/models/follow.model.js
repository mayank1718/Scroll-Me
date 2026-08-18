const mongoose = require("mongoose");

const followSchema = new mongoose.Schema(
  {
    followee: {
      type: mongoose.Schema.Types.ObjectId,
      ref:"users",
      required: true,
    },
    follower: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },
  },
  { timestamps: true },
);

const followModel = mongoose.model("follow", followSchema);

module.exports = followModel;
