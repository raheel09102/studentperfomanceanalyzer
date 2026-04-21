# School Login System

A full-stack login system for students and teachers built with React, Node.js, and MySQL.

## Features

- Separate login for students and teachers
- Secure authentication using JWT
- Modern and responsive UI
- Protected routes based on user type
- MySQL database integration

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

## Setup Instructions

### Database Setup

1. Install MySQL Server if you haven't already
2. Create a new database:
```sql
CREATE DATABASE school_login_db;
```

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a .env file in the backend directory with the following content:
```
PORT=5000
JWT_SECRET=your-super-secret-key-change-this-in-production
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your-mysql-password
DB_NAME=school_login_db
```

4. Start the backend server:
```bash
npm start
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the frontend development server:
```bash
npm start
```

The application will be available at `http://localhost:3000`

## Usage

1. Choose user type (Student or Teacher)
2. Enter email and password
3. Click login
4. You will be redirected to the appropriate dashboard upon successful login

## Security Features

- Password hashing using bcrypt
- JWT token-based authentication
- Protected API routes
- SQL injection prevention
- CORS enabled
- Environment variables for sensitive data

## API Endpoints

- POST `/api/auth/student/login` - Student login
- POST `/api/auth/teacher/login` - Teacher login
- GET `/api/student/dashboard` - Protected student dashboard
- GET `/api/teacher/dashboard` - Protected teacher dashboard 