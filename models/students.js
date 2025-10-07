const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    rollNo: { type: String, required: true, unique: true },
    branch: { type: String, required: true },
    cgpa: { type: Number, required: true },
    state: { type: String, required: true },
    yearOfJoining: { type: Number, required: true },
    subjects: [{ type: String }]
});

module.exports = mongoose.model('Student', studentSchema);