const userModel = require("../models/user.model");
const bcrpyt = require("bcrypt");
const jwt = require("jsonwebtoken");
const redis = require("../config/cache");

async function registerUser(req, res) {
  const { username, email, password } = req.body;
  const isUserExist = await userModel.findOne({
    $or: [{ email }, { username }],
  });

  if (isUserExist) {
    return res.status(409).json({
      message:
        email == isUserExist.email
          ? "email already exist"
          : "username already exist",
    });
  }

  const hash = await bcrpyt.hash(password, 10);
  const user = await userModel.create({
    username,
    email,
    password: hash,
  });

  const token = jwt.sign(
    {
      username: user.username,
      userId: user._id,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  res.cookie("token", token);

  res.status(200).json({
    message: "user registered successfully",
    user: {
      username: user.username,
      email: user.email,
    },
  });
}

async function loginUser(req, res) {
  const { username, email, password } = req.body;
  const user = await userModel
    .findOne({
      $or: [{ email }, { username }],
    })
    .select("+password");

  if (!user) {
    return res.status(404).json({
      message: "invalid credentials",
    });
  }

  const isPasswordMatch = bcrpyt.compare(password, user.password);

  if (!isPasswordMatch) {
    return res.status(404).json({
      message: "invalid credentials",
    });
  }

  const token = jwt.sign(
    {
      username: user.username,
      userId: user._id,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  res.cookie("token", token);

  res.status(200).json({
    message: "user log-in successfully",
    user: {
      username: user.username,
      email: user.email,
    },
  });
}

async function getMe(req, res) {
  const userId = req.user.userId;
  const user = await userModel.findById(userId);
  if (!user) {
    return res.status(404).json({
      message: "user not found",
    });
  }

  res.status(200).json({
    message: "user fetched",
    user,
  });
}

async function logout(req, res) {
  const token = req.cookies.token;
  await redis.set(token, Date.now().toString(), "EX", 60 * 60);
  res.clearCookie(token);
  res.status(200).json({
    message: "user log-out"
  })
}

module.exports = { registerUser, loginUser, getMe, logout };
