const mongoose = require('mongoose');

const loveLetetterSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    recipientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    occasion: {
        type: String,
        enum: ['anniversary', 'birthday', 'valentine', 'just-because', 'apology', 'confession'],
        required: true
    },
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    scheduledDate: {
        type: Date,
        required: true
    },
    sent: {
        type: Boolean,
        default: false
    },
    sentDate: {
        type: Date
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('LoveLetter', loveLetetterSchema);
