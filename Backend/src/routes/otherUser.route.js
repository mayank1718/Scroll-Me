const express = require("express");
const { getOtherUserData } = require("../controllers/otherUser.controller");

const otherUserRouter = express.Router();


/* GET /api/other-user/:userId */
otherUserRouter.get("/:userId",getOtherUserData)

module.exports = otherUserRouter;
