const express = require('express');
const router = express.Router();
const gradeController = require('../controllers/gradeController');

router.get('/', gradeController.getAllGrades);

router.get('/student/:studentId', gradeController.getGradesByStudent);

router.post('/', gradeController.addGrade);

router.put('/:id', gradeController.updateGrade);

router.delete('/:id', gradeController.deleteGrade);

module.exports = router;