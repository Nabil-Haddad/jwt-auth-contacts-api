const asyncHandler = require("express-async-handler");
const User = require("../models/user.model.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// @desc User registration
// @route POST /api/users/Register
// @access Public
const Register = asyncHandler(async (req, res) => {
  // Destructure the request body
  const { username, email, password } = req.body;
  //verify if all fields are provided
  if (!username || !email || !password) {
    res.status(400);
    throw new Error("All fields are mandatory");
  }
  // Check if the user already exists
  const CheckUser = await User.findOne({ email });
  if (CheckUser) {
    res.status(400);
    throw new Error("User already registered with this email");
  }
  //create the hash password
  const hashPassword = await bcrypt.hash(password, 10);
  // Create a new user
  const user = await User.create({
    username,
    email,
    password: hashPassword,
  });
  //verify the user creation and send response
  if (user) {
    res.status(201).json({
      _id: user.id,
      email: user.email,
      username: user.username,
    });
  } else {
    res.status(400);
    throw new Error("User data is not valid");
  }
});

// @desc User login
// @route POST /api/users/Login
// @access Public
const Login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400);
    throw new Error("All fields are mandatory");
  }
  // Check if the user exists
  const user = await User.findOne({ email });
  //compare the password
  if (user && (await bcrypt.compare(password, user.password))) {
    // Create JWT token for the user
    const accessToken = jwt.sign(
      {
        user: {
          username: user.username,
          email: user.email,
          id: user.id,
        },
      },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "30m" }
    );
    res.status(200).json(accessToken);
  } else {
    res.status(401);
    throw new Error("Email or Password is not valid");
  }
});

// @desc Get current user information
// @route GET /api/users/current
// @access Private
const getCurrentUser = asyncHandler(async (req, res) => {
  res.json(req.user);
});

module.exports = {
  Register,
  Login,
  getCurrentUser,
};
