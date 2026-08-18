const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

/* require routes */
const authRoute = require("./routes/auth.route");
const reelRoute = require("./routes/reel.route");
const commentRoute = require("./routes/comment.route");
const followRoute = require("./routes/follow.route");
/* use routes */
app.use("/api/auth", authRoute);
app.use("/api/reels", reelRoute);
app.use("/api/comments", commentRoute);
app.use("/api/follow", followRoute);

module.exports = app;
