const express = require('express');
const router = express.Router();
const scholarshipController = require('../controllers/scholarshipController');

// GET /api/scholarships - Get all scholarships
router.get('/', scholarshipController.getAllScholarships);

// GET /api/scholarships/eligible - Get eligible students for scholarship (CGPA > 9)
router.get('/eligible', scholarshipController.getEligibleStudents);

// POST /api/scholarships - Award scholarship
router.post('/', scholarshipController.awardScholarship);

// PUT /api/scholarships/:id - Update scholarship
router.put('/:id', scholarshipController.updateScholarship);

// DELETE /api/scholarships/:id - Delete scholarship
router.delete('/:id', scholarshipController.deleteScholarship);

module.exports = router;