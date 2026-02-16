const mongoose = require('mongoose');

const stickyNoteSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    relatedUserIds: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    content: {
        type: String,
        required: true
    },
    mood: {
        type: String,
        enum: ['angry', 'sad', 'funny', 'happy', 'love', 'sweet'],
        default: 'happy'
    },
    color: {
        type: String,
        default: '#FFE5E5'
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

module.exports = mongoose.model('StickyNote', stickyNoteSchema);
