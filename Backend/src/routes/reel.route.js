const express = require("express");
const reelController = require("../controllers/reel.controller");
const reelRoute = express.Router();
const upload = require("../middlewares/reel.middlware");
const identifyUser = require("../middlewares/auth.middleware");

reelRoute.post("/",identifyUser,upload.single("reels"),reelController.createReel);

reelRoute.get("/myReel", identifyUser, reelController.getMyReel);

reelRoute.post("/like/:reelId", identifyUser, reelController.likeReel);

reelRoute.delete("/unlike/:reelId", identifyUser, reelController.unlikeReel);

reelRoute.get("/get-feed", identifyUser, reelController.getFeed);

module.exports = reelRoute;
