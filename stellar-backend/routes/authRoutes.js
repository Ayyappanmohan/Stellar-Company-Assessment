const express = require('express');
const router = express.Router();
const { registerUser, setPassword, loginUser ,sendOTP, verifyOTPAndResetPassword} = require('../controllers/authController');
const { set } = require('mongoose');

// Route to register a new user
router.post('/register', registerUser);
router.post('/set-password/:token', setPassword);
router.post('/login',loginUser);
router.post('/send-otp', sendOTP);
router.post('/verify-otp', verifyOTPAndResetPassword);

// Dummy placeholder route
router.get('/test', (req, res) => {
  res.send('Auth route working');
});

module.exports = router;