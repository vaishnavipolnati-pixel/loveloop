const mongoose = require('mongoose');

const wellbeingSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    emotional: {
        type: Number,
        min: 0,
        max: 100
    },
    connection: {
        type: Number,
        min: 0,
        max: 100
    },
    joy: {
        type: Number,
        min: 0,
        max: 100
    },
    balance: {
        type: Number,
        min: 0,
        max: 100
    },
    overallScore: {
        type: Number,
        min: 0,
        max: 100
    },
    notes: {
        type: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Wellbeing', wellbeingSchema);
