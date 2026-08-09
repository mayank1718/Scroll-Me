const express = require("express");
const reelController = require("../controllers/reel.controller");
const reelRoute = express.Router();
const upload = require("../middlewares/reel.middlware");
const identifyUser = require("../middlewares/auth.middleware");

reelRoute.post("/",identifyUser,upload.single("reels"),reelController.createReel,);

reelRoute.get("/", identifyUser, reelController.getReel);

reelRoute.get("/:reelId", identifyUser, reelController.getReelDetails);

reelRoute.get("/my/reel", identifyUser, reelController.getMyReel);

module.exports = reelRoute;
