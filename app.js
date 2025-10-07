const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./db');
const Logger = require('./utils/logger');

// Import routes
const studentRoutes = require('./routes/studentRoutes');
const attendanceRoutes = require('./routes/attendanceRoutes');
const gradeRoutes = require('./routes/gradeRoutes');
const scholarshipRoutes = require('./routes/scholarshipRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/students', studentRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/grades', gradeRoutes);
app.use('/api/scholarships', scholarshipRoutes);

// Root route
app.get('/', (req, res) => {
    res.json({
        message: 'Student Management System API',
        version: '1.0.0',
        endpoints: {
            students: '/api/students',
            attendance: '/api/attendance',
            grades: '/api/grades',
            scholarships: '/api/scholarships'
        }
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    Logger.error(`${err.message}`);
    res.status(500).json({
        message: 'Something went wrong!',
        error: process.env.NODE_ENV === 'production' ? {} : err
    });
});

// 404 handler - Changed from '*' to catch-all middleware
app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

app.listen(PORT, () => {
    Logger.server(`Server running on port ${PORT}`);
    Logger.info(`Visit http://localhost:${PORT} to access the API`);
});

module.exports = app;