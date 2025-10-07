const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

// GET /api/students - Get all students
router.get('/', studentController.getAllStudents);

// GET /api/students/:id - Get student by ID
router.get('/:id', studentController.getStudentById);

// POST /api/students - Create new student
router.post('/', studentController.createStudent);

// PUT /api/students/:id - Update student
router.put('/:id', studentController.updateStudent);

// DELETE /api/students/:id - Delete student
router.delete('/:id', studentController.deleteStudent);

// GET /api/students/state/:state - Find students from specific state
router.get('/state/:state', studentController.getStudentsByState);

// GET /api/students/year/:year - Find students who joined in specific year
router.get('/year/:year', studentController.getStudentsByYear);

// GET /api/students/subject/:subject - Find students taking specific subject
router.get('/subject/:subject', studentController.getStudentsBySubject);

module.exports = router;