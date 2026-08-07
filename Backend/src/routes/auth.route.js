const express = require("express");
const authController = require("../controllers/auth.controller");
const identifyUser = require("../middlewares/auth.middleware");
const registerValidator = require("../validation/register.validation");
const loginValidator = require("../validation/login.validation");
const authRoute = express.Router();

authRoute.post("/register", registerValidator, authController.registerUser);
authRoute.post("/login", loginValidator, authController.loginUser);
authRoute.get("/get-me", identifyUser, authController.getMe);
authRoute.get("/logout", identifyUser, authController.logout);

module.exports = authRoute;
