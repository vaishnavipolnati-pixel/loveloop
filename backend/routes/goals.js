const express = require('express');
const router = express.Router();
const Goal = require('../models/Goal');
const { authenticateToken } = require('./auth');

// Get all goals
router.get('/', authenticateToken, async (req, res) => {
    try {
        const goals = await Goal.find({
            $or: [
                { userId: req.user.userId },
                { relatedUserIds: req.user.userId }
            ]
        }).sort({ deadline: 1 });

        res.json(goals);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create goal
router.post('/', authenticateToken, async (req, res) => {
    try {
        const { title, description, category, deadline, milestone, relatedUserIds } = req.body;

        const goal = new Goal({
            userId: req.user.userId,
            title,
            description,
            category,
            deadline: deadline ? new Date(deadline) : null,
            milestone: milestone || false,
            relatedUserIds: relatedUserIds || []
        });

        await goal.save();
        res.status(201).json(goal);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update goal
router.put('/:id', authenticateToken, async (req, res) => {
    try {
        const goal = await Goal.findById(req.params.id);

        if (!goal || goal.userId.toString() !== req.user.userId) {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        Object.assign(goal, req.body);
        goal.updatedAt = new Date();
        await goal.save();

        res.json(goal);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Mark goal as completed
router.patch('/:id/complete', authenticateToken, async (req, res) => {
    try {
        const goal = await Goal.findById(req.params.id);

        if (!goal || goal.userId.toString() !== req.user.userId) {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        goal.completed = true;
        goal.completedDate = new Date();
        await goal.save();

        res.json(goal);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete goal
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        const goal = await Goal.findById(req.params.id);

        if (!goal || goal.userId.toString() !== req.user.userId) {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        await Goal.deleteOne({ _id: req.params.id });
        res.json({ message: 'Goal deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
