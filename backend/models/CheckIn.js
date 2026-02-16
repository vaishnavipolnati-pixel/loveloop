const mongoose = require('mongoose');

const checkInSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    relatedUserId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    mood: {
        type: String,
        required: true
    },
    emotionalState: {
        love: { type: Number, min: 0, max: 100 },
        joy: { type: Number, min: 0, max: 100 },
        trust: { type: Number, min: 0, max: 100 },
        growth: { type: Number, min: 0, max: 100 }
    },
    thoughts: {
        type: String
    },
    gratitude: {
        type: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('CheckIn', checkInSchema);
