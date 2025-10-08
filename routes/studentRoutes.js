const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

router.get('/', studentController.getAllStudents);

router.get('/:id', studentController.getStudentById);

router.post('/', studentController.createStudent);

router.put('/:id', studentController.updateStudent);

router.delete('/:id', studentController.deleteStudent);

router.get('/state/:state', studentController.getStudentsByState);

router.get('/year/:year', studentController.getStudentsByYear);

router.get('/subject/:subject', studentController.getStudentsBySubject);

module.exports = router;