const XLSX = require('xlsx');
const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');
const path = require('path');

// Database configuration
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'Madhav@2004',  // Use your actual database password
  database: 'school_login_db'
};

// Function to generate password from student name
const generatePassword = (fullName) => {
  const firstName = fullName.split(' ')[0];
  return `${firstName.toLowerCase()}@123`;
};

// Function to hash password
const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

// Function to validate email
const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// Function to validate mobile number
const validateMobile = (mobile) => {
  return /^\d{10}$/.test(mobile.toString());
};

// Function to clean mobile number
const cleanMobileNumber = (mobile) => {
  // Remove any non-digit characters
  return mobile.toString().replace(/[^0-9]/g, '').slice(-10);
};

// Function to clean email
const cleanEmail = (email) => {
  if (!email) return '';
  // Remove spaces and convert to lowercase
  return email.toString().trim().toLowerCase();
};

async function importStudents(excelFilePath) {
  let connection;
  try {
    // Read Excel file
    const workbook = XLSX.readFile(excelFilePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const students = XLSX.utils.sheet_to_json(worksheet);

    // Connect to database
    connection = await mysql.createConnection(dbConfig);
    console.log('Connected to database');

    // Create students table if it doesn't exist
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS students (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        name VARCHAR(255) NOT NULL,
        roll_no VARCHAR(50) NOT NULL,
        branch VARCHAR(100) NOT NULL,
        usn VARCHAR(50) UNIQUE NOT NULL,
        college_id VARCHAR(100) UNIQUE NOT NULL,
        father_name VARCHAR(255) NOT NULL,
        father_mobile VARCHAR(15) NOT NULL,
        father_email VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Process each student
    for (const student of students) {
      try {
        // Clean and validate data
        const cleanedMobile = cleanMobileNumber(student.fatherMobileNumber);
        const cleanedStudentEmail = cleanEmail(student.studentMailId);
        const cleanedFatherEmail = cleanEmail(student.fatherMailId);

        // Validate required fields
        if (!student.rollNo || !student.branch || !student.usn || 
            !student.studentFullName || !student.studentCollegeId || 
            !cleanedStudentEmail || !student.fatherName || 
            !cleanedMobile || !cleanedFatherEmail) {
          console.error(`Missing or invalid required fields for student: ${student.studentFullName || 'Unknown'}`);
          continue;
        }

        // Validate email formats
        if (!validateEmail(cleanedStudentEmail)) {
          console.error(`Invalid student email format: ${student.studentMailId}`);
          continue;
        }
        if (!validateEmail(cleanedFatherEmail)) {
          console.error(`Invalid father email format: ${student.fatherMailId}`);
          continue;
        }

        // Validate mobile number
        if (cleanedMobile.length !== 10) {
          console.error(`Invalid father mobile number: ${student.fatherMobileNumber}`);
          continue;
        }

        // Generate and hash password
        const plainPassword = generatePassword(student.studentFullName);
        const hashedPassword = await hashPassword(plainPassword);

        // Insert into database
        await connection.execute(
          `INSERT INTO students (
            email, password, name, roll_no, branch, usn, 
            college_id, father_name, father_mobile, father_email
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            cleanedStudentEmail,
            hashedPassword,
            student.studentFullName,
            student.rollNo,
            student.branch,
            student.usn,
            student.studentCollegeId,
            student.fatherName,
            cleanedMobile,
            cleanedFatherEmail
          ]
        );

        console.log(`
Successfully imported student:
- Name: ${student.studentFullName}
- Email: ${cleanedStudentEmail}
- Password: ${plainPassword}
- USN: ${student.usn}
- College ID: ${student.studentCollegeId}
----------------------------------------`);
      } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
          console.error(`Duplicate entry found for student: ${student.studentFullName}`);
        } else {
          console.error(`Error importing student ${student.studentFullName}:`, err.message);
        }
      }
    }

    console.log('\nImport completed! Students can now login with their college email and password (firstname@123)');
  } catch (error) {
    console.error('Import failed:', error);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

// Get Excel file path from command line argument
const excelFilePath = process.argv[2];
if (!excelFilePath) {
  console.error('Please provide the Excel file path as an argument');
  console.error('Usage: node uploadExcel.js path/to/your/excel/file.xlsx');
  process.exit(1);
}

// Run the import
importStudents(path.resolve(excelFilePath)); 