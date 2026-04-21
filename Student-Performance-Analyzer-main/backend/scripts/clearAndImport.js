const mysql = require('mysql2/promise');

async function clearAndImport() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Madhav@2004',
    database: 'school_login_db'
  });

  try {
    // Clear existing data
    await connection.execute('DELETE FROM student_login');
    console.log('Cleared existing student data');
    
    // Close this connection
    await connection.end();
    
    // Now run the import script
    require('./importStudents.js');
    
  } catch (error) {
    console.error('Error:', error.message);
    if (connection) {
      await connection.end();
    }
  }
}

clearAndImport(); 