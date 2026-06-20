const express = require("express");
const router = express.Router();
const {
  Register,
  Login,
  getCurrentUser,
} = require("../Controllers/User.controller.js");
const validateToken = require("../middlewares/validateTokenHandler.js");

router.post("/Register", Register);

router.post("/Login", Login);

router.get("/current", validateToken, getCurrentUser);

module.exports = router;
