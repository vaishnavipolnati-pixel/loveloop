const express = require('express');
const router = express.Router();
const Memory = require('../models/Memory');
const { authenticateToken } = require('./auth');

// Get all memories for user
router.get('/', authenticateToken, async (req, res) => {
    try {
        const memories = await Memory.find({
            $or: [
                { userId: req.user.userId },
                { relatedUserIds: req.user.userId }
            ]
        }).sort({ createdAt: -1 });

        res.json(memories);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create memory
router.post('/', authenticateToken, async (req, res) => {
    try {
        const { title, description, emotion, date, imageData, relatedUserIds } = req.body;

        const memory = new Memory({
            userId: req.user.userId,
            title,
            description,
            emotion,
            date: date || new Date(),
            imageData,
            relatedUserIds: relatedUserIds || []
        });

        await memory.save();
        res.status(201).json(memory);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update memory
router.put('/:id', authenticateToken, async (req, res) => {
    try {
        const memory = await Memory.findById(req.params.id);

        if (!memory || memory.userId.toString() !== req.user.userId) {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        Object.assign(memory, req.body);
        memory.updatedAt = new Date();
        await memory.save();

        res.json(memory);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete memory
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        const memory = await Memory.findById(req.params.id);

        if (!memory || memory.userId.toString() !== req.user.userId) {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        await Memory.deleteOne({ _id: req.params.id });
        res.json({ message: 'Memory deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
