const express = require('express');
const router = express.Router();
const { register, login, refresh, logout, profil } = require('../controller/authController');
const verifyToken = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.post('/refresh', refresh);
router.post('/logout', verifyToken, logout);
router.get('/profil', verifyToken, profil);

module.exports = router;