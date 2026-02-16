const express = require('express');
const router = express.Router();
const Wellbeing = require('../models/Wellbeing');
const { authenticateToken } = require('./auth');

// Get all wellbeing records
router.get('/', authenticateToken, async (req, res) => {
    try {
        const records = await Wellbeing.find({ userId: req.user.userId })
            .sort({ date: -1 });

        res.json(records);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get wellbeing by date range
router.get('/range/:startDate/:endDate', authenticateToken, async (req, res) => {
    try {
        const records = await Wellbeing.find({
            userId: req.user.userId,
            date: {
                $gte: new Date(req.params.startDate),
                $lte: new Date(req.params.endDate)
            }
        }).sort({ date: -1 });

        res.json(records);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create wellbeing record
router.post('/', authenticateToken, async (req, res) => {
    try {
        const { emotional, connection, joy, balance, notes } = req.body;

        const overallScore = Math.round((emotional + connection + joy + balance) / 4);

        const wellbeing = new Wellbeing({
            userId: req.user.userId,
            emotional,
            connection,
            joy,
            balance,
            overallScore,
            notes
        });

        await wellbeing.save();
        res.status(201).json(wellbeing);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update wellbeing record
router.put('/:id', authenticateToken, async (req, res) => {
    try {
        const wellbeing = await Wellbeing.findById(req.params.id);

        if (!wellbeing || wellbeing.userId.toString() !== req.user.userId) {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        Object.assign(wellbeing, req.body);

        if (req.body.emotional || req.body.connection || req.body.joy || req.body.balance) {
            const scores = [
                wellbeing.emotional || 0,
                wellbeing.connection || 0,
                wellbeing.joy || 0,
                wellbeing.balance || 0
            ];
            wellbeing.overallScore = Math.round(scores.reduce((a, b) => a + b) / 4);
        }

        await wellbeing.save();
        res.json(wellbeing);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete wellbeing record
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        const wellbeing = await Wellbeing.findById(req.params.id);

        if (!wellbeing || wellbeing.userId.toString() !== req.user.userId) {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        await Wellbeing.deleteOne({ _id: req.params.id });
        res.json({ message: 'Record deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
