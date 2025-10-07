const Grade = require('../models/grade');

// Get all grades
exports.getAllGrades = async(req, res) => {
    try {
        const grades = await Grade.find().populate('student');
        res.json(grades);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get grades by student ID
exports.getGradesByStudent = async(req, res) => {
    try {
        const grades = await Grade.find({ student: req.params.studentId }).populate('student');
        res.json(grades);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Add grade
exports.addGrade = async(req, res) => {
    try {
        const grade = new Grade(req.body);
        const savedGrade = await grade.save();
        res.status(201).json(savedGrade);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update grade
exports.updateGrade = async(req, res) => {
    try {
        const grade = await Grade.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!grade) {
            return res.status(404).json({ message: 'Grade not found' });
        }
        res.json(grade);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete grade
exports.deleteGrade = async(req, res) => {
    try {
        const grade = await Grade.findByIdAndDelete(req.params.id);
        if (!grade) {
            return res.status(404).json({ message: 'Grade not found' });
        }
        res.json({ message: 'Grade deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};