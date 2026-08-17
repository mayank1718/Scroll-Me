const express = require("express");
const reelController = require("../controllers/reel.controller");
const reelRoute = express.Router();
const upload = require("../middlewares/reel.middlware");
const identifyUser = require("../middlewares/auth.middleware");

reelRoute.post("/",identifyUser,upload.single("reels"),reelController.createReel);

reelRoute.get("/", identifyUser, reelController.getReel);

reelRoute.get("/feed", identifyUser, reelController.getFeed);

reelRoute.get("/my/reel", identifyUser, reelController.getMyReel);

reelRoute.post("/:reelId/like", identifyUser, reelController.likeReel);

reelRoute.delete("/:reelId/unlike", identifyUser, reelController.unlikeReel);

reelRoute.get("/get-feed", identifyUser, reelController.getFeed);

module.exports = reelRoute;
