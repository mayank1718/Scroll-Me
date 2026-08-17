const express = require("express");
const identifyUser = require("../middlewares/auth.middleware");
const commentController = require("../controllers/comment.controller");

const commentRoute = express.Router();

// POST /api/comments/:reelId
commentRoute.post("/:reelId", identifyUser, commentController.createComment);

// GET / api / comments /: reelId
commentRoute.get("/:reelId", identifyUser,commentController.getComment);

module.exports = commentRoute;
