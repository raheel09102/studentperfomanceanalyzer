-- Create student_login table
CREATE TABLE student_login (
    id INT PRIMARY KEY AUTO_INCREMENT,
    roll_no VARCHAR(20) NOT NULL,
    branch VARCHAR(100) NOT NULL,
    usn VARCHAR(20) UNIQUE NOT NULL,
    student_full_name VARCHAR(100) NOT NULL,
    student_college_id VARCHAR(20) UNIQUE NOT NULL,
    student_mail_id VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    father_name VARCHAR(100) NOT NULL,
    father_mobile VARCHAR(15) NOT NULL,
    father_mail_id VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    is_active BOOLEAN DEFAULT TRUE
);

-- Sample insert statement (you would replace these with actual data from Excel)
INSERT INTO student_login (
    roll_no,
    branch,
    usn,
    student_full_name,
    student_college_id,
    student_mail_id,
    password,
    father_name,
    father_mobile,
    father_mail_id
) VALUES 
('101', 'Computer Science', 'CS21001', 'John Doe', 'JD2021CS', 'john.doe@college.edu', 'john@123', 'John Doe Sr.', '9876543210', 'johndoesr@gmail.com'),
('102', 'Information Science', 'IS21002', 'Jane Smith', 'JS2021IS', 'jane.smith@college.edu', 'jane@123', 'Robert Smith', '9876543211', 'robert.smith@gmail.com');

-- Create indexes for faster queries
CREATE INDEX idx_student_mail_id ON student_login(student_mail_id);
CREATE INDEX idx_student_college_id ON student_login(student_college_id);
CREATE INDEX idx_usn ON student_login(usn); 