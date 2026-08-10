const express = require("express");
const reelController = require("../controllers/reel.controller");
const reelRoute = express.Router();
const upload = require("../middlewares/reel.middlware");
const identifyUser = require("../middlewares/auth.middleware");

reelRoute.post("/",identifyUser,upload.single("reels"),reelController.createReel);

reelRoute.get("/", identifyUser, reelController.getReel);

reelRoute.get("/feed", identifyUser, reelController.getFeed);

reelRoute.get("/my/reel", identifyUser, reelController.getMyReel);

reelRoute.post("/like/:reelId", identifyUser, reelController.likeReel);

reelRoute.post("/unlike/:reelId", identifyUser, reelController.unlikeReel);

reelRoute.get("/:reelId", identifyUser, reelController.getReelDetails);

module.exports = reelRoute;
