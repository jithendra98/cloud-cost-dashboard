const express = require('express');
const { signup, login, getProfile, signupValidation, loginValidation } = require('../controllers/auth.controller');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.post('/signup', signupValidation, signup);
router.post('/login', loginValidation, login);
router.get('/me', authenticate, getProfile);

module.exports = router;
