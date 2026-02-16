const express = require('express');
const router = express.Router();
const StickyNote = require('../models/StickyNote');
const { authenticateToken } = require('./auth');

// Get all sticky notes
router.get('/', authenticateToken, async (req, res) => {
    try {
        const notes = await StickyNote.find({
            $or: [
                { userId: req.user.userId },
                { relatedUserIds: req.user.userId }
            ]
        }).sort({ createdAt: -1 });

        res.json(notes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create sticky note
router.post('/', authenticateToken, async (req, res) => {
    try {
        const { content, mood, color, relatedUserIds } = req.body;

        const moodColors = {
            angry: '#FFB3BA',
            sad: '#BAE1FF',
            funny: '#FFFFBA',
            happy: '#BAFFC9',
            love: '#FFB3E6',
            sweet: '#DDA0DD'
        };

        const note = new StickyNote({
            userId: req.user.userId,
            content,
            mood: mood || 'happy',
            color: color || moodColors[mood] || '#FFE5E5',
            relatedUserIds: relatedUserIds || []
        });

        await note.save();
        res.status(201).json(note);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update sticky note
router.put('/:id', authenticateToken, async (req, res) => {
    try {
        const note = await StickyNote.findById(req.params.id);

        if (!note || note.userId.toString() !== req.user.userId) {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        Object.assign(note, req.body);
        note.updatedAt = new Date();
        await note.save();

        res.json(note);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete sticky note
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        const note = await StickyNote.findById(req.params.id);

        if (!note || note.userId.toString() !== req.user.userId) {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        await StickyNote.deleteOne({ _id: req.params.id });
        res.json({ message: 'Note deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
