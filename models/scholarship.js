const mongoose = require('mongoose');

const scholarshipSchema = new mongoose.Schema({
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    amount: { type: Number, required: true },
    awardedOn: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Scholarship', scholarshipSchema);