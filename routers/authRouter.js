const express = require('express');
const AuthController = require('../controllers/authController');
const router = express.Router();

// Registro y login
router.post('/register', AuthController.register);
router.post('/login', AuthController.login);


// Logout
router.get('/logout', AuthController.logout);

module.exports = router;
