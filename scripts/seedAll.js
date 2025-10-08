const mongoose = require('mongoose');
const Student = require('../models/students');
const Attendance = require('../models/attendance');
const Grade = require('../models/grade');
const Scholarship = require('../models/scholarship');
require('dotenv').config();

// Students data directly in this file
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
}];

async function seedAllData() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/sms');
        console.log('Connected to MongoDB');

        // Clear all collections
        await Promise.all([
            Student.deleteMany({}),
            Attendance.deleteMany({}),
            Grade.deleteMany({}),
            Scholarship.deleteMany({})
        ]);
        console.log('Cleared all existing data');

        // Seed students first
        const students = await Student.insertMany(studentsData);
        console.log(`✅ Added ${students.length} students`);

        // Seed attendance - Fixed field name from studentId to student
        const attendanceData = [];
        students.forEach(student => {
            for (let i = 0; i < 20; i++) {
                const randomDate = new Date();
                randomDate.setDate(randomDate.getDate() - Math.floor(Math.random() * 90));
                
                attendanceData.push({
                    student: student._id, // Changed from studentId to student
                    subject: student.subjects[Math.floor(Math.random() * student.subjects.length)],
                    date: randomDate,
                    status: Math.random() > 0.2 ? 'Present' : 'Absent',
                    remarks: Math.random() > 0.8 ? 'Late arrival' : ''
                });
            }
        });
        
        const attendanceRecords = await Attendance.insertMany(attendanceData);
        console.log(`✅ Added ${attendanceRecords.length} attendance records`);

        // Seed grades - Fixed field name from studentId to student
        const gradeData = [];
        const examTypes = ['Mid-term', 'Final', 'Assignment', 'Quiz', 'Project'];
        
        students.forEach(student => {
            student.subjects.forEach(subject => {
                examTypes.forEach(examType => {
                    const baseScore = (student.cgpa / 10) * 100;
                    const variation = (Math.random() - 0.5) * 20;
                    const marks = Math.max(0, Math.min(100, Math.round(baseScore + variation)));
                    
                    gradeData.push({
                        student: student._id, // Changed from studentId to student
                        subject: subject,
                        examType: examType,
                        marks: marks,
                        maxMarks: 100,
                        examDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
                        semester: student.yearOfJoining === 2023 ? Math.floor(Math.random() * 4) + 1 : Math.floor(Math.random() * 6) + 3
                    });
                });
            });
        });

        const gradeRecords = await Grade.insertMany(gradeData);
        console.log(`✅ Added ${gradeRecords.length} grade records`);

        // Seed scholarships - Fixed field name from studentId to student
        const eligibleStudents = students.filter(s => s.cgpa >= 8.5);
        const scholarshipTypes = [
            { name: 'Merit Scholarship', amount: 50000, criteria: 'CGPA >= 9.0' },
            { name: 'Need-based Scholarship', amount: 30000, criteria: 'Financial need + CGPA >= 8.5' },
            { name: 'State Scholarship', amount: 25000, criteria: 'State-specific scholarship' },
            { name: 'Research Excellence', amount: 40000, criteria: 'Research projects + CGPA >= 9.2' }
        ];

        const scholarshipData = [];
        eligibleStudents.forEach(student => {
            const numScholarships = Math.random() > 0.6 ? 2 : 1;
            const selectedScholarships = scholarshipTypes.sort(() => 0.5 - Math.random()).slice(0, numScholarships);
            
            selectedScholarships.forEach(scholarship => {
                const applicationDate = new Date();
                applicationDate.setDate(applicationDate.getDate() - Math.floor(Math.random() * 30));
                
                const statuses = ['Applied', 'Approved', 'Rejected', 'Disbursed'];
                const status = statuses[Math.floor(Math.random() * statuses.length)];
                
                scholarshipData.push({
                    student: student._id, // Changed from studentId to student
                    scholarshipName: scholarship.name,
                    amount: scholarship.amount,
                    applicationDate: applicationDate,
                    status: status,
                    eligibilityCriteria: scholarship.criteria,
                    disbursementDate: status === 'Disbursed' ? new Date(applicationDate.getTime() + 30 * 24 * 60 * 60 * 1000) : null
                });
            });
        });

        const scholarshipRecords = await Scholarship.insertMany(scholarshipData);
        console.log(`✅ Added ${scholarshipRecords.length} scholarship records`);

        console.log('\n🎉 Database seeding completed successfully!');
        console.log(`📊 Summary:
        - Students: ${students.length}
        - Attendance: ${attendanceRecords.length}
        - Grades: ${gradeRecords.length}
        - Scholarships: ${scholarshipRecords.length}`);

        mongoose.connection.close();
        console.log('Database connection closed');
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        mongoose.connection.close();
    }
}

seedAllData();