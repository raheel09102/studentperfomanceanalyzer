const mysql = require('mysql2/promise');
require('dotenv').config({ path: './backend/.env' });

async function checkDb() {
  console.log('Connecting to:', process.env.DB_NAME);
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    const [students] = await connection.execute('SELECT id, student_mail_id FROM student_login');
    console.log('Students in DB:', students);

    const [teachers] = await connection.execute('SELECT id, email FROM teachers');
    console.log('Teachers in DB:', teachers);

    await connection.end();
  } catch (err) {
    console.error('Error:', err);
  }
}

checkDb();
