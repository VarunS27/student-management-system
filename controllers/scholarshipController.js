const Scholarship = require('../models/scholarship');
const Student = require('../models/students');

// Get all scholarships
exports.getAllScholarships = async(req, res) => {
    try {
        const scholarships = await Scholarship.find().populate('student');
        res.json(scholarships);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get eligible students for scholarship (CGPA > 9)
exports.getEligibleStudents = async(req, res) => {
    try {
        const eligibleStudents = await Student.find({ cgpa: { $gt: 9 } });
        res.json(eligibleStudents);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Award scholarship
exports.awardScholarship = async(req, res) => {
    try {
        const scholarship = new Scholarship(req.body);
        const savedScholarship = await scholarship.save();
        res.status(201).json(savedScholarship);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update scholarship
exports.updateScholarship = async(req, res) => {
    try {
        const scholarship = await Scholarship.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!scholarship) {
            return res.status(404).json({ message: 'Scholarship not found' });
        }
        res.json(scholarship);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete scholarship
exports.deleteScholarship = async(req, res) => {
    try {
        const scholarship = await Scholarship.findByIdAndDelete(req.params.id);
        if (!scholarship) {
            return res.status(404).json({ message: 'Scholarship not found' });
        }
        res.json({ message: 'Scholarship deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};