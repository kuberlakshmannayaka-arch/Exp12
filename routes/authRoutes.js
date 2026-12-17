const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const router = express.Router();
const SECRET_KEY = 'mySecretKeyVVCE';
// Temporary user storage in array
let users = [];
// User Registration
router.post('/register', async (req, res) => {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    users.push({
        username,
        password: hashedPassword
    });
    // stores the user details in the array
    res.json({ message: 'User registered successfully' });
});
// User Login
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username);
    if (!user) {
        return res.status(401).json({
            message: 'Invalid username or password'
        });
    }
    const validPassword = await bcrypt.compare(
        password,
        user.password 
    );
    if (!validPassword) {
        return res.status(401).json({
            message: 'Invalid username or password'
        });
    }
    // Generate JWT
    const token = jwt.sign(
        { username: user.username },
        SECRET_KEY,
        { expiresIn: '1h' }
    );
    res.json({
        message: 'Login successful',
        token: token
    });
});
// Protected Route
const authMiddleware = require('../middleware/authMiddleware');
router.get('/profile', authMiddleware, (req, res) => {
    res.json({
        message: 'Access granted',
        user: req.user
    });
});
module.exports = router;