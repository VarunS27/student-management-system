const Student = require('../models/students');

// Get all students
exports.getAllStudents = async(req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get student by ID
exports.getStudentById = async(req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create new student
exports.createStudent = async(req, res) => {
    try {
        const student = new Student(req.body);
        const savedStudent = await student.save();
        res.status(201).json(savedStudent);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update student
exports.updateStudent = async(req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.json(student);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete student
exports.deleteStudent = async(req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.json({ message: 'Student deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Find students from specific state
exports.getStudentsByState = async(req, res) => {
    try {
        const students = await Student.find({ state: req.params.state });
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Find students who joined in specific year
exports.getStudentsByYear = async(req, res) => {
    try {
        const students = await Student.find({ yearOfJoining: req.params.year });
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Find students taking specific subject
exports.getStudentsBySubject = async(req, res) => {
    try {
        const students = await Student.find({ subjects: req.params.subject });
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};