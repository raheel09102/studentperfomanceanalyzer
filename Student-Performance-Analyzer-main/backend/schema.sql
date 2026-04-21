-- Copy and paste this script into the Supabase SQL Editor

-- Admin Table
CREATE TABLE IF NOT EXISTS admin (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Teacher Table
CREATE TABLE IF NOT EXISTS teacher (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  subject VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Student Table
CREATE TABLE IF NOT EXISTS student (
  id SERIAL PRIMARY KEY,
  student_mail_id VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  student_full_name VARCHAR(255) NOT NULL,
  roll_no VARCHAR(20) NOT NULL,
  branch VARCHAR(100) NOT NULL,
  usn VARCHAR(20) UNIQUE NOT NULL,
  student_college_id VARCHAR(20) UNIQUE NOT NULL,
  father_name VARCHAR(100) NOT NULL,
  father_mobile VARCHAR(15) NOT NULL,
  father_email VARCHAR(100) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Note: Row Level Security (RLS) is intentionally not enabled to let the Express server 
-- interact with the tables using the Anon key without restrictions.
-- The Express server will enforce the role-based access control.
