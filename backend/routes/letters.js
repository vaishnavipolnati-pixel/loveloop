const express = require('express');
const router = express.Router();
const LoveLetter = require('../models/LoveLetter');
const { authenticateToken } = require('./auth');

// Get all love letters
router.get('/', authenticateToken, async (req, res) => {
    try {
        const letters = await LoveLetter.find({
            $or: [
                { userId: req.user.userId },
                { recipientId: req.user.userId }
            ]
        }).sort({ createdAt: -1 });

        res.json(letters);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create love letter
router.post('/', authenticateToken, async (req, res) => {
    try {
        const { occasion, title, content, scheduledDate, recipientId } = req.body;

        const letter = new LoveLetter({
            userId: req.user.userId,
            recipientId: recipientId || null,
            occasion,
            title,
            content,
            scheduledDate: new Date(scheduledDate),
            sent: false
        });

        await letter.save();
        res.status(201).json(letter);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update love letter
router.put('/:id', authenticateToken, async (req, res) => {
    try {
        const letter = await LoveLetter.findById(req.params.id);

        if (!letter || letter.userId.toString() !== req.user.userId) {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        Object.assign(letter, req.body);
        letter.updatedAt = new Date();
        await letter.save();

        res.json(letter);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Mark as sent
router.patch('/:id/send', authenticateToken, async (req, res) => {
    try {
        const letter = await LoveLetter.findById(req.params.id);

        if (!letter || letter.userId.toString() !== req.user.userId) {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        letter.sent = true;
        letter.sentDate = new Date();
        await letter.save();

        res.json(letter);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete love letter
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        const letter = await LoveLetter.findById(req.params.id);

        if (!letter || letter.userId.toString() !== req.user.userId) {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        await LoveLetter.deleteOne({ _id: req.params.id });
        res.json({ message: 'Letter deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
