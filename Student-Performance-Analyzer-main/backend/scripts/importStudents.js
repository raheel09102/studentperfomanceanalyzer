require('dotenv').config();
const XLSX = require('xlsx');
const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');
const path = require('path');

// Database configuration
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'Madhav@2004',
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

// Function to clean and validate mobile number
const cleanMobileNumber = (mobile) => {
  if (!mobile) return null;
  
  // Convert to string and remove all non-digit characters
  const cleaned = mobile.toString().replace(/[^0-9]/g, '');
  
  // If international format (e.g. 977-9841688109), take last 10 digits
  return cleaned.slice(-10);
};

// Function to validate mobile number
const validateMobile = (mobile) => {
  if (!mobile) return false;
  const cleaned = cleanMobileNumber(mobile);
  return /^\d{10}$/.test(cleaned);
};

// Function to clean email
const cleanEmail = (email) => {
  if (!email) return null;
  const cleaned = email.toString().trim().toLowerCase();
  
  // If email doesn't contain @, try to fix common patterns
  if (!cleaned.includes('@')) {
    // If it starts with @, remove it and append domain
    if (cleaned.startsWith('@')) {
      return cleaned.slice(1) + '@gmail.com';
    }
    // Otherwise just append @gmail.com
    return cleaned + '@gmail.com';
  }
  
  return cleaned;
};

// Function to validate email
const validateEmail = (email) => {
  if (!email) return false;
  const cleaned = cleanEmail(email);
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned);
};

// Function to clean college ID
const cleanCollegeId = (id) => {
  if (!id) return null;
  // Remove any special characters and spaces
  return id.toString().replace(/[^a-zA-Z0-9]/g, '');
};

async function importStudents(filePath) {
  let connection;
  try {
    // Connect to database
    connection = await mysql.createConnection(dbConfig);
    console.log('Connected to database');

    // Create table if it doesn't exist
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS student_login (
        id INT PRIMARY KEY AUTO_INCREMENT,
        roll_no VARCHAR(20) NOT NULL,
        branch VARCHAR(100) NOT NULL,
        usn VARCHAR(20) UNIQUE NOT NULL,
        student_full_name VARCHAR(100) NOT NULL,
        student_college_id VARCHAR(100) UNIQUE NOT NULL,
        student_mail_id VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        father_name VARCHAR(100) NOT NULL,
        father_mobile VARCHAR(15) NOT NULL,
        father_mail_id VARCHAR(100) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_login TIMESTAMP NULL,
        is_active BOOLEAN DEFAULT TRUE,
        INDEX idx_student_mail_id (student_mail_id),
        INDEX idx_student_college_id (student_college_id),
        INDEX idx_usn (usn)
      )
    `);
    console.log('Table structure ensured');

    // Read Excel file
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const students = XLSX.utils.sheet_to_json(worksheet);

    let successCount = 0;
    let errorCount = 0;
    let errorLog = [];

    // Process each student
    for (let i = 0; i < students.length; i++) {
      const student = students[i];
      const rowNum = i + 2; // Excel row number (accounting for header)
      
      try {
        // Clean and validate data
        const cleanedData = {
          rollNo: student.rollNo?.toString().trim(),
          branch: student.branch?.toString().trim(),
          usn: student.usn?.toString().trim().toUpperCase(),
          studentFullName: student.studentFullName?.toString().trim(),
          studentCollegeId: cleanCollegeId(student.studentCollegeId),
          studentMailId: cleanEmail(student.studentMailId),
          fatherName: student.fatherName?.toString().trim(),
          fatherMobileNumber: cleanMobileNumber(student.fatherMobileNumber),
          fatherMailId: cleanEmail(student.fatherMailId)
        };

        // Validate required fields
        const missingFields = [];
        Object.entries(cleanedData).forEach(([key, value]) => {
          if (!value) missingFields.push(key);
        });

        if (missingFields.length > 0) {
          throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
        }

        // Validate email formats
        if (!validateEmail(cleanedData.studentMailId)) {
          throw new Error(`Invalid student email format: ${student.studentMailId}`);
        }
        if (!validateEmail(cleanedData.fatherMailId)) {
          throw new Error(`Invalid father email format: ${student.fatherMailId}`);
        }

        // Validate mobile number
        if (!validateMobile(cleanedData.fatherMobileNumber)) {
          throw new Error(`Invalid father mobile number: ${student.fatherMobileNumber}`);
        }

        // Generate and hash password
        const plainPassword = generatePassword(cleanedData.studentFullName);
        const hashedPassword = await hashPassword(plainPassword);

        // Insert into database
        await connection.execute(
          `INSERT INTO student_login (
            roll_no, branch, usn, student_full_name, student_college_id, 
            student_mail_id, password, father_name, father_mobile, father_mail_id
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            cleanedData.rollNo,
            cleanedData.branch,
            cleanedData.usn,
            cleanedData.studentFullName,
            cleanedData.studentCollegeId,
            cleanedData.studentMailId,
            hashedPassword,
            cleanedData.fatherName,
            cleanedData.fatherMobileNumber,
            cleanedData.fatherMailId
          ]
        );

        successCount++;
        console.log(`
Successfully imported student (Row ${rowNum}):
- Name: ${cleanedData.studentFullName}
- College ID: ${cleanedData.studentCollegeId}
- Email: ${cleanedData.studentMailId}
- Password: ${plainPassword}
- USN: ${cleanedData.usn}
- Father's Contact: ${cleanedData.fatherMobileNumber} | ${cleanedData.fatherMailId}
----------------------------------------`);

      } catch (err) {
        errorCount++;
        const errorMsg = `Row ${rowNum} (${student.studentFullName || 'Unknown'}): ${err.message}`;
        errorLog.push(errorMsg);
        console.error(errorMsg);
      }
    }

    // Print summary
    console.log(`
Import Summary:
--------------
Total Records: ${students.length}
Successfully Imported: ${successCount}
Failed: ${errorCount}

Error Log:
${errorLog.join('\n')}
`);

  } catch (error) {
    console.error('Import failed:', error);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

// Run the import
const excelFilePath = process.argv[2] || "C:/Users/hp/OneDrive/Desktop/rihil/sec_a.xlsx";
if (!excelFilePath) {
  console.error('Please provide the Excel file path');
  process.exit(1);
}

importStudents(excelFilePath); 