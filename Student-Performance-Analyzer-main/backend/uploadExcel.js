const XLSX = require('xlsx');
const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');

// Database configuration
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'Madhav@2004',
  database: 'school_login_db'
};

// Function to clean and validate mobile number
const cleanMobileNumber = (mobile) => {
  if (!mobile) return null;
  // Remove all non-digit characters
  const cleaned = mobile.toString().replace(/\D/g, '');
  // Ensure it's 10 digits
  return cleaned.length === 10 ? cleaned : null;
};

// Function to clean and validate email
const cleanEmail = (email) => {
  if (!email) return null;
  return email.toString().trim().toLowerCase();
};

// Function to validate email format
const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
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
          studentCollegeId: student.studentCollegeId?.toString().trim().toLowerCase(),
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

// If running directly (not imported as module)
if (require.main === module) {
  const excelPath = process.argv[2];
  if (!excelPath) {
    console.error('Please provide the Excel file path');
    process.exit(1);
  }
  importStudents(excelPath);
}

module.exports = importStudents; 