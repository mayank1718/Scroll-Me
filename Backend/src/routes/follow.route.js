const express = require("express");
const identifyUser = require("../middlewares/auth.middleware");
const followController = require("../controllers/follow.controller")

const followRoute = express.Router();

// POST /api/follow/:userId
followRoute.post("/:userId", identifyUser, followController.follow);

// GET /api/following
followRoute.get("/", identifyUser, followController.getAllUsers);



module.exports = followRoute;
