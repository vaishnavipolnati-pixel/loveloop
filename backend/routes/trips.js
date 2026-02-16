const express = require('express');
const router = express.Router();
const Trip = require('../models/Trip');
const { authenticateToken } = require('./auth');

// Get all trips
router.get('/', authenticateToken, async (req, res) => {
    try {
        const trips = await Trip.find({
            $or: [
                { userId: req.user.userId },
                { relatedUserIds: req.user.userId }
            ]
        }).sort({ startDate: -1 });

        res.json(trips);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create trip
router.post('/', authenticateToken, async (req, res) => {
    try {
        const { destination, duration, startDate, budget, activities, notes, relatedUserIds } = req.body;

        const start = new Date(startDate);
        const end = new Date(start);
        end.setDate(end.getDate() + duration - 1);

        const trip = new Trip({
            userId: req.user.userId,
            destination,
            duration,
            startDate: start,
            endDate: end,
            budget,
            activities: activities || [],
            notes,
            relatedUserIds: relatedUserIds || []
        });

        await trip.save();
        res.status(201).json(trip);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update trip
router.put('/:id', authenticateToken, async (req, res) => {
    try {
        const trip = await Trip.findById(req.params.id);

        if (!trip || trip.userId.toString() !== req.user.userId) {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        Object.assign(trip, req.body);
        trip.updatedAt = new Date();
        await trip.save();

        res.json(trip);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete trip
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        const trip = await Trip.findById(req.params.id);

        if (!trip || trip.userId.toString() !== req.user.userId) {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        await Trip.deleteOne({ _id: req.params.id });
        res.json({ message: 'Trip deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
