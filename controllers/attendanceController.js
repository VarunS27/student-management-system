const Attendance = require('../models/attendance');

// Get all attendance records
exports.getAllAttendance = async(req, res) => {
    try {
        const attendance = await Attendance.find().populate('student');
        res.json(attendance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get attendance by student ID
exports.getAttendanceByStudent = async(req, res) => {
    try {
        const attendance = await Attendance.find({ student: req.params.studentId }).populate('student');
        res.json(attendance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Mark attendance
exports.markAttendance = async(req, res) => {
    try {
        const attendance = new Attendance(req.body);
        const savedAttendance = await attendance.save();
        res.status(201).json(savedAttendance);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update attendance
exports.updateAttendance = async(req, res) => {
    try {
        const attendance = await Attendance.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!attendance) {
            return res.status(404).json({ message: 'Attendance record not found' });
        }
        res.json(attendance);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete attendance record
exports.deleteAttendance = async(req, res) => {
    try {
        const attendance = await Attendance.findByIdAndDelete(req.params.id);
        if (!attendance) {
            return res.status(404).json({ message: 'Attendance record not found' });
        }
        res.json({ message: 'Attendance record deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};