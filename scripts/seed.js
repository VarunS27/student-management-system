const mongoose = require('mongoose');
const Student = require('../models/students');
require('dotenv').config();

// Sample student data
const studentsData = [{
        name: "Aarav Sharma",
        rollNo: "CS001",
        branch: "Computer Science",
        cgpa: 9.2,
        state: "Maharashtra",
        yearOfJoining: 2023,
        subjects: ["Data Structures", "Algorithms", "Database Management"]
    },
    {
        name: "Priya Patel",
        rollNo: "EC002",
        branch: "Electronics",
        cgpa: 8.7,
        state: "Gujarat",
        yearOfJoining: 2022,
        subjects: ["Circuit Analysis", "Digital Electronics", "Signal Processing"]
    },
    {
        name: "Rohit Kumar",
        rollNo: "ME003",
        branch: "Mechanical",
        cgpa: 9.5,
        state: "Bihar",
        yearOfJoining: 2023,
        subjects: ["Thermodynamics", "Fluid Mechanics", "Machine Design"]
    },
    {
        name: "Sneha Reddy",
        rollNo: "CS004",
        branch: "Computer Science",
        cgpa: 9.8,
        state: "Telangana",
        yearOfJoining: 2023,
        subjects: ["Data Structures", "Algorithms", "Machine Learning"]
    },
    {
        name: "Arjun Singh",
        rollNo: "CE005",
        branch: "Civil",
        cgpa: 8.3,
        state: "Rajasthan",
        yearOfJoining: 2022,
        subjects: ["Structural Engineering", "Concrete Technology", "Surveying"]
    },
    {
        name: "Kavya Nair",
        rollNo: "EC006",
        branch: "Electronics",
        cgpa: 9.1,
        state: "Kerala",
        yearOfJoining: 2023,
        subjects: ["Circuit Analysis", "Microprocessors", "Communication Systems"]
    },
    {
        name: "Vikram Joshi",
        rollNo: "CS007",
        branch: "Computer Science",
        cgpa: 8.9,
        state: "Maharashtra",
        yearOfJoining: 2022,
        subjects: ["Data Structures", "Web Development", "Database Management"]
    },
    {
        name: "Ananya Gupta",
        rollNo: "ME008",
        branch: "Mechanical",
        cgpa: 9.3,
        state: "Delhi",
        yearOfJoining: 2023,
        subjects: ["Heat Transfer", "Manufacturing Processes", "CAD/CAM"]
    },
    {
        name: "Karan Verma",
        rollNo: "CE009",
        branch: "Civil",
        cgpa: 8.6,
        state: "Punjab",
        yearOfJoining: 2022,
        subjects: ["Construction Management", "Hydraulics", "Geotechnical Engineering"]
    },
    {
        name: "Divya Iyer",
        rollNo: "CS010",
        branch: "Computer Science",
        cgpa: 9.7,
        state: "Tamil Nadu",
        yearOfJoining: 2023,
        subjects: ["Algorithms", "Artificial Intelligence", "Software Engineering"]
    }
];

async function seedDatabase() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/sms');
        console.log('Connected to MongoDB');

        // Clear existing students
        await Student.deleteMany({});
        console.log('Cleared existing students');

        // Insert sample students
        const students = await Student.insertMany(studentsData);
        console.log(`Successfully added ${students.length} students to the database`);

        // Display added students
        students.forEach((student, index) => {
            console.log(`${index + 1}. ${student.name} - ${student.rollNo} - CGPA: ${student.cgpa}`);
        });

        mongoose.connection.close();
        console.log('Database connection closed');
    } catch (error) {
        console.error('Error seeding database:', error);
        mongoose.connection.close();
    }
}

// Run the seed function
seedDatabase();