const express = require('express');
const router = express.Router();
const CheckIn = require('../models/CheckIn');
const { authenticateToken } = require('./auth');

// Get all check-ins
router.get('/', authenticateToken, async (req, res) => {
    try {
        const checkIns = await CheckIn.find({
            $or: [
                { userId: req.user.userId },
                { relatedUserId: req.user.userId }
            ]
        }).sort({ createdAt: -1 });

        res.json(checkIns);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create check-in
router.post('/', authenticateToken, async (req, res) => {
    try {
        const { mood, emotionalState, thoughts, gratitude, relatedUserId } = req.body;

        const checkIn = new CheckIn({
            userId: req.user.userId,
            relatedUserId: relatedUserId || null,
            mood,
            emotionalState: emotionalState || {},
            thoughts,
            gratitude
        });

        await checkIn.save();
        res.status(201).json(checkIn);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get check-in by date
router.get('/date/:date', authenticateToken, async (req, res) => {
    try {
        const startDate = new Date(req.params.date);
        const endDate = new Date(startDate);
        endDate.setDate(endDate.getDate() + 1);

        const checkIn = await CheckIn.findOne({
            userId: req.user.userId,
            createdAt: { $gte: startDate, $lt: endDate }
        });

        res.json(checkIn || {});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
