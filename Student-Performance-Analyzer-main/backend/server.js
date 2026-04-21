import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import supabase from './db.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Initialize Database Defaults (Requires tables to be created via schema.sql)
async function initDb() {
  try {
    // Note: Tables must be created manually in Supabase SQL editor using schema.sql
    console.log('Verifying default identities...');

    // Create default admin if not exists
    const { data: adminExists } = await supabase.from('admin').select('id').eq('email', 'admin@test.com');
    if (!adminExists || adminExists.length === 0) {
      const hashedAdminPassword = await bcrypt.hash('admin123', 10);
      const { error } = await supabase.from('admin').insert([{
        email: 'admin@test.com',
        password: hashedAdminPassword,
        name: 'Test Admin'
      }]);
      if (!error) console.log('Test admin account created');
    }

    // Create default teacher
    const { data: teacherExists } = await supabase.from('teacher').select('id').eq('email', 'teacher@test.com');
    if (!teacherExists || teacherExists.length === 0) {
      const hashedTeacherPassword = await bcrypt.hash('test123', 10);
      const { error } = await supabase.from('teacher').insert([{
        email: 'teacher@test.com',
        password: hashedTeacherPassword,
        name: 'Test Teacher',
        subject: 'Mathematics'
      }]);
      if (!error) console.log('Test teacher account created');
    }

    // Create default student
    const { data: studentExists } = await supabase.from('student').select('id').eq('student_mail_id', 'student@test.com');
    if (!studentExists || studentExists.length === 0) {
      const hashedStudentPassword = await bcrypt.hash('test123', 10);
      const { error } = await supabase.from('student').insert([{
        student_mail_id: 'student@test.com',
        password: hashedStudentPassword,
        student_full_name: 'Test Student',
        roll_no: 'TEST001',
        branch: 'Computer Science',
        usn: 'TEST001CS',
        student_college_id: 'CS001',
        father_name: 'Test Father',
        father_mobile: '9876543210',
        father_email: 'father@test.com'
      }]);
      if (!error) console.log('Test student account created');
    }

  } catch (error) {
    console.error('Error initializing database records:', error);
  }
}
initDb();

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Login routes
app.post('/api/auth/:userType/login', async (req, res) => {
  const { email, password } = req.body;
  const { userType } = req.params;

  console.log('Login attempt:', { userType, email });

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  if (!['admin', 'teacher', 'student'].includes(userType)) {
    return res.status(400).json({ message: 'Invalid user type' });
  }

  const emailField = userType === 'student' ? 'student_mail_id' : 'email';
  const nameField = userType === 'student' ? 'student_full_name' : 'name';

  try {
    const { data: rows, error } = await supabase.from(userType).select('*').eq(emailField, email);

    if (error) throw error;

    const user = rows && rows[0];

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user[emailField],
        type: userType
      },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '1h' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        email: user[emailField],
        name: user[nameField],
        type: userType
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Dashboard routes
app.get('/api/:userType/dashboard', authenticateToken, (req, res) => {
  const { userType } = req.params;
  if (req.user.type !== userType) {
    return res.status(403).json({ message: 'Unauthorized access' });
  }
  res.json({ message: `Welcome to ${userType} dashboard` });
});

// Student profile endpoint
app.get('/api/auth/student/profile', authenticateToken, async (req, res) => {
  if (req.user.type !== 'student') {
    return res.status(403).json({ message: 'Unauthorized access' });
  }

  try {
    const { data, error } = await supabase.from('student')
      .select('id, student_mail_id, student_full_name, roll_no, branch, usn, student_college_id, father_name, father_mobile, father_email')
      .eq('id', req.user.id)
      .single();

    if (error || !data) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Map output to expected camelCase aliases like "studentMailId" in frontend if needed
    res.json({
      id: data.id,
      studentMailId: data.student_mail_id,
      studentFullName: data.student_full_name,
      roll_no: data.roll_no,
      branch: data.branch,
      usn: data.usn,
      college_id: data.student_college_id,
      father_name: data.father_name,
      father_mobile: data.father_mobile,
      father_email: data.father_email
    });
    
  } catch (error) {
    console.error('Error fetching student profile:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Role-Based Access Control logic
const checkAccess = (targetTable) => {
  return (req, res, next) => {
    const { type } = req.user;
    if (type === 'admin') {
      return next();
    }
    if (type === 'teacher' && targetTable === 'student') {
      return next();
    }
    return res.status(403).json({ message: 'Forbidden: Insufficient permissions to modify this table' });
  };
};

// API endpoints to demonstrate Role-Based Access Control to tables
const tables = ['admin', 'teacher', 'student'];

tables.forEach(table => {
  // Demo GET access (Read)
  app.get(`/api/manage/${table}`, authenticateToken, checkAccess(table), async (req, res) => {
    try {
      let selectArgs = '*';
      if (table === 'admin') selectArgs = 'id, email, name, created_at';
      if (table === 'teacher') selectArgs = 'id, email, name, subject, created_at';
      if (table === 'student') selectArgs = 'id, student_mail_id, student_full_name, roll_no, branch, usn, student_college_id, father_name, father_mobile, father_email, created_at';

      const { data, error } = await supabase.from(table).select(selectArgs);
      
      if (error) throw error;
      
      // Map properties for students backward compatibility
      if (table === 'student') {
        const transformedData = data.map(d => ({
          ...d,
          studentMailId: d.student_mail_id,
          studentFullName: d.student_full_name,
          college_id: d.student_college_id
        }));
        return res.json(transformedData);
      }
      
      res.json(data);
    } catch (error) {
      console.error(`Error fetching ${table}:`, error);
      res.status(500).json({ message: 'Server error' });
    }
  });

  // Demo POST access (Create)
  app.post(`/api/manage/${table}`, authenticateToken, checkAccess(table), async (req, res) => {
    // Basic CREATE example using Supabase logic
    try {
      if (req.body.password) {
        req.body.password = await bcrypt.hash(req.body.password, 10);
      }
      const { data, error } = await supabase.from(table).insert([req.body]).select();
      
      if (error) throw error;
      res.json({ message: `Record created successfully in ${table}`, data });
    } catch (error) {
      res.status(500).json({ message: 'Server error', error });
    }
  });

  // Demo DELETE access (Delete)
  app.delete(`/api/manage/${table}/:id`, authenticateToken, checkAccess(table), async (req, res) => {
    try {
      const { id } = req.params;
      const { error } = await supabase.from(table).delete().eq('id', id);
      
      if (error) throw error;
      res.json({ message: `${table} record deleted` });
    } catch (error) {
      console.error(`Error deleting from ${table}:`, error);
      res.status(500).json({ message: 'Server error' });
    }
  });
});

// Test endpoint
app.get('/api/test', (req, res) => {
  res.json({ message: 'Server is running normally' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});