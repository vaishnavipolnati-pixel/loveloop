const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Middleware to verify JWT
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.sendStatus(401);

    jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret_key', (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

// Register
router.post('/register', async (req, res) => {
    try {
        const { email, password, relationshipType } = req.body;

        if (!email || !password || !relationshipType) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'Email already registered' });
        }

        const user = new User({
            email,
            password,
            relationshipType,
            connectedUsers: []
        });

        await user.save();

        const token = jwt.sign(
            { userId: user._id, email: user.email },
            process.env.JWT_SECRET || 'your_jwt_secret_key',
            { expiresIn: '7d' }
        );

        res.status(201).json({
            message: 'User registered successfully',
            token,
            user: { id: user._id, email: user.email, relationshipType: user.relationshipType }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password required' });
        }

        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const validPassword = await user.comparePassword(password);
        if (!validPassword) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { userId: user._id, email: user.email },
            process.env.JWT_SECRET || 'your_jwt_secret_key',
            { expiresIn: '7d' }
        );

        res.json({
            message: 'Login successful',
            token,
            user: { id: user._id, email: user.email, relationshipType: user.relationshipType }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get user profile
router.get('/profile', authenticateToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.userId)
            .select('-password')
            .populate('connectedUsers', 'email relationshipType');

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Connect users (for shared accounts)
router.post('/connect', authenticateToken, async (req, res) => {
    try {
        const { partnerEmail } = req.body;

        if (!partnerEmail) {
            return res.status(400).json({ error: 'Partner email required' });
        }

        const currentUser = await User.findById(req.user.userId);
        const partnerUser = await User.findOne({ email: partnerEmail.toLowerCase() });

        if (!partnerUser) {
            return res.status(404).json({ error: 'Partner user not found' });
        }

        if (!currentUser.connectedUsers.includes(partnerUser._id)) {
            currentUser.connectedUsers.push(partnerUser._id);
            await currentUser.save();
        }

        if (!partnerUser.connectedUsers.includes(currentUser._id)) {
            partnerUser.connectedUsers.push(currentUser._id);
            await partnerUser.save();
        }

        res.json({ message: 'Users connected successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = { router, authenticateToken };
