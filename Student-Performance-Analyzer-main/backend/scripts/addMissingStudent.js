const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

async function addStudent() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Madhav@2004',
    database: 'school_login_db'
  });

  const password = 'akshaya@123';
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  try {
    await connection.execute(
      `INSERT INTO student_login (
        roll_no, branch, usn, student_full_name, student_college_id,
        student_mail_id, password, father_name, father_mobile, father_mail_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        '15',
        'Information Science',
        '1CR24IS015',
        'Akshaya Subrahmanya Hebbar',
        'akshayaise24cmritacin',
        'akshayhebbar06@gmail.com',
        hashedPassword,
        'Subrahmanya Hebbar',
        '9845070806',
        'subramanyahebbar@gmail.com'
      ]
    );

    console.log(`
Successfully added missing student:
- Name: Akshaya Subrahmanya Hebbar
- College ID: akshayaise24cmritacin
- Email: akshayhebbar06@gmail.com
- Password: ${password}
- USN: 1CR24IS015
- Father's Contact: 9845070806 | subramanyahebbar@gmail.com
----------------------------------------`);
  } catch (error) {
    console.error('Failed to add student:', error.message);
  } finally {
    await connection.end();
  }
}

addStudent().catch(console.error); 