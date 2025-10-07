const express = require('express');
const router = express.Router();
const gradeController = require('../controllers/gradeController');

// GET /api/grades - Get all grades
router.get('/', gradeController.getAllGrades);

// GET /api/grades/student/:studentId - Get grades by student ID
router.get('/student/:studentId', gradeController.getGradesByStudent);

// POST /api/grades - Add grade
router.post('/', gradeController.addGrade);

// PUT /api/grades/:id - Update grade
router.put('/:id', gradeController.updateGrade);

// DELETE /api/grades/:id - Delete grade
router.delete('/:id', gradeController.deleteGrade);

module.exports = router;