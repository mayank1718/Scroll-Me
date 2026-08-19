const express = require("express");
const identifyUser = require("../middlewares/auth.middleware");
const followController = require("../controllers/follow.controller");
const { validateUserId } = require("../middlewares/validateUserId.middleware");

const followRoute = express.Router();

// POST /api/follow/:userId
followRoute.post(
  "/follow/:userId",
  identifyUser,
  validateUserId,
  followController.follow,
);

// GET /api/follow
followRoute.get("/follow", identifyUser, followController.getAllUsers);

// DELETE /api/unfollow
followRoute.delete(
  "/unfollow/:userId",
  identifyUser,
  validateUserId,
  followController.unfollowUser,
);

module.exports = followRoute;
