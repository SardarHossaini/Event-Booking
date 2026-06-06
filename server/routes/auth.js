const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
  verifyOTP,
} = require("../controllers/authConteroller");

// Placeholder for user registration
router.post("/register", registerUser);
// Placeholder for user login
router.post("/login", loginUser);
// Placeholder for OTP verification
router.post("/verify-otp", verifyOTP);

module.exports = router;
