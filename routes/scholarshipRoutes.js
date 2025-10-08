const express = require('express');
const router = express.Router();
const scholarshipController = require('../controllers/scholarshipController');

router.get('/', scholarshipController.getAllScholarships);

router.get('/eligible', scholarshipController.getEligibleStudents);

router.post('/', scholarshipController.awardScholarship);

router.put('/:id', scholarshipController.updateScholarship);

router.delete('/:id', scholarshipController.deleteScholarship);

module.exports = router;