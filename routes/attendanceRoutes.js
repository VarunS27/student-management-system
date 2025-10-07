const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');

// GET /api/attendance - Get all attendance records
router.get('/', attendanceController.getAllAttendance);

// GET /api/attendance/student/:studentId - Get attendance by student ID
router.get('/student/:studentId', attendanceController.getAttendanceByStudent);

// POST /api/attendance - Mark attendance
router.post('/', attendanceController.markAttendance);

// PUT /api/attendance/:id - Update attendance
router.put('/:id', attendanceController.updateAttendance);

// DELETE /api/attendance/:id - Delete attendance record
router.delete('/:id', attendanceController.deleteAttendance);

module.exports = router;