const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "https://scroll-me-3.onrender.com",
    credentials: true,
  }),
);

/* require routes */
const authRoute = require("./routes/auth.route");
const reelRoute = require("./routes/reel.route");
const commentRoute = require("./routes/comment.route");
const followRoute = require("./routes/follow.route");
const otherUserRouter = require("./routes/otherUser.route");

/* use routes */
app.use("/api/auth", authRoute);
app.use("/api/reels", reelRoute);
app.use("/api/comments", commentRoute);
app.use("/api", followRoute);
app.use("/api/other-user", otherUserRouter);

module.exports = app;
