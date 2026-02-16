require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Import routes
const { router: authRoutes } = require('./routes/auth');
const memoriesRoutes = require('./routes/memories');
const stickyNotesRoutes = require('./routes/stickyNotes');
const lettersRoutes = require('./routes/letters');
const tripsRoutes = require('./routes/trips');
const checkInsRoutes = require('./routes/checkIns');
const goalsRoutes = require('./routes/goals');
const wellbeingRoutes = require('./routes/wellbeing');

const app = express();

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true
}));

// Connect to MongoDB
connectDB();

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'LoveLoop Backend is running' });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/memories', memoriesRoutes);
app.use('/api/sticky-notes', stickyNotesRoutes);
app.use('/api/letters', lettersRoutes);
app.use('/api/trips', tripsRoutes);
app.use('/api/check-ins', checkInsRoutes);
app.use('/api/goals', goalsRoutes);
app.use('/api/wellbeing', wellbeingRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`LoveLoop Backend Server running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
