import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Button,
  ThemeProvider,
  createTheme,
  CssBaseline,
  Tabs,
  Tab,
  Avatar,
  List,
  ListItem,
  ListItemText,
  Divider,
  Badge,
  Chip,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableSortLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Modal,
  TextField,
  FormControlLabel,
  Switch,
  FormGroup,
  ListItemIcon,
  InputLabel,
  Select,
  MenuItem,
  Snackbar,
  Alert,
  Radio,
  RadioGroup,
  FormControl
} from '@mui/material';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  BarChart, Bar, Cell, ResponsiveContainer
} from 'recharts';
import {
  Dashboard as DashboardIcon,
  Person as PersonIcon,
  School as SchoolIcon,
  EmojiEvents as AchievementsIcon,
  Assessment as AssessmentIcon,
  Notifications as NotificationsIcon,
  Settings as SettingsIcon,
  Close as CloseIcon,
  Event as EventIcon,
  PhotoCamera as PhotoCameraIcon,
  CompareArrows as CompareArrowsIcon,
  FilterList as FilterListIcon,
  Search as SearchIcon,
  Brightness4 as Brightness4Icon,
  Brightness7 as Brightness7Icon,
  Language as LanguageIcon,
  Security as SecurityIcon,
  Link as LinkIcon,
  Save as SaveIcon,
  AccountCircle as AccountIcon,
  Notifications as NotificationsPreferenceIcon,
  Palette as PaletteIcon,
  Apps as AppsIcon,
  Help as HelpIcon,
  Check as CheckIcon
} from '@mui/icons-material';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './Dashboard.css';
import authService from '../services/authService';
import studentService from '../services/studentService';
import { useNavigate } from 'react-router-dom';
import ChatbotWidget from './chatbot';  // Update import path

const StudentDashboard = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [sortConfig, setSortConfig] = useState({
    key: 'score',
    direction: 'desc'
  });
  
  // Add new states for comparison
  const [selectedSubject, setSelectedSubject] = useState('Mathematics');
  const [comparisonType, setComparisonType] = useState('class');
  const [selectedEntity, setSelectedEntity] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const [studentData, setStudentData] = useState({
    name: '',
    usn: 'CS21001',
    email: 'student@example.com',
    department: 'Computer Science',
    semester: '4th',
    section: 'A',
    fatherName: 'John Doe Sr.',
    fatherEmail: '',
    fatherMobile: '',
    rollNo: '',
    studentId: '',
    courses: [], // Add default empty array for courses
    semesterData: {
      1: {
        courses: [
          { id: 1, name: 'Math', grade: 'A', score: 92, instructor: 'DR. Dipansha Kumari' },
          { id: 2, name: 'Physics', grade: 'A+', score: 95, instructor: 'Prof. Kavitha' },
          { id: 3, name: 'ELN', grade: 'A-', score: 88, instructor: 'DR. Nageshwar Rao' },
          { id: 4, name: 'IOT', grade: 'B+', score: 85, instructor: 'DR. Dhananjay' },
          { id: 5, name: 'POP', grade: 'A', score: 90, instructor: 'Prof. Sruthi' },
          { id: 6, name: 'IDT', grade: 'A', score: 89, instructor: 'DR. Gopi' },
          { id: 7, name: 'English', grade: 'A-', score: 87, instructor: 'Prof. Shreyas' },
          { id: 8, name: 'Kannada', grade: 'B+', score: 86, instructor: 'DR. Puneet' }
        ]
      },
      2: {
        courses: [
          { id: 1, name: 'Math', grade: 'A', score: 90, instructor: 'DR. Dipansha Kumari' },
          { id: 2, name: 'ELE', grade: 'A+', score: 94, instructor: 'Prof. Ramesh' },
          { id: 3, name: 'English', grade: 'A-', score: 88, instructor: 'Prof. Shreyas' },
          { id: 4, name: 'Python', grade: 'A', score: 92, instructor: 'DR. Kavitha' },
          { id: 5, name: 'Chemistry', grade: 'B+', score: 85, instructor: 'DR. Dhananjay' },
          { id: 6, name: 'SFH', grade: 'A', score: 89, instructor: 'DR. Gopi' },
          { id: 7, name: 'CIP', grade: 'A-', score: 87, instructor: 'Prof. Shreyas' },
          { id: 8, name: 'CEAD', grade: 'B+', score: 86, instructor: 'DR. Puneet' }
        ]
      }
    },
    announcements: [
      { id: 1, title: 'Upcoming Test', message: 'Mathematics test next week' },
      { id: 2, title: 'Science Project', message: 'Submit your projects by Friday' }
    ],
    performance: {
      academic: {
        cgpa: 8.85,
        percentage: 88.5,
        rank: "Top 5%",
        semesterWise: [
          { semester: 1, cgpa: 8.2, percentage: 82 },
          { semester: 2, cgpa: 8.4, percentage: 84 },
          { semester: 3, cgpa: 8.6, percentage: 86 },
          { semester: 4, cgpa: 8.85, percentage: 88.5 }
        ]
      },
      behavioral: {
        attendance: 92,
        punctuality: 88,
        assignmentSubmission: 95,
        classParticipation: 90,
        achievements: 85,
        extracurricular: 87,
        leadership: 89,
        teamwork: 91
      },
      peerComparison: {
        departmentRank: 5,
        totalStudents: 120,
        competitiveExams: [
          { exam: "GATE Mock Test", rank: 15, totalParticipants: 500, date: "2024-02-15" },
          { exam: "Coding Competition", rank: 8, totalParticipants: 200, date: "2024-01-20" },
          { exam: "Hackathon 2024", rank: 3, totalParticipants: 150, date: "2024-01-10" },
          { exam: "Technical Quiz", rank: 1, totalParticipants: 80, date: "2023-12-15" }
        ]
      },
      projectWork: {
        completed: [
          {
            name: "AI-Powered Attendance System",
            technology: "Python, OpenCV, TensorFlow",
            completion: "2024-02-01",
            grade: "A+",
            description: "Facial recognition based attendance system with 98% accuracy"
          },
          {
            name: "E-Commerce Platform",
            technology: "MERN Stack",
            completion: "2024-01-15",
            grade: "A",
            description: "Full-stack e-commerce solution with payment integration"
          },
          {
            name: "Smart Home Automation",
            technology: "IoT, Arduino, React Native",
            completion: "2023-12-20",
            grade: "A+",
            description: "IoT-based home automation system with mobile app control"
          },
          {
            name: "Data Analytics Dashboard",
            technology: "Python, React, D3.js",
            completion: "2023-11-30",
            grade: "A",
            description: "Interactive dashboard for business analytics"
          }
        ],
        ongoing: [
          {
            name: "Machine Learning Research",
            technology: "Python, Scikit-learn, PyTorch",
            startDate: "2024-01-01",
            progress: 65,
            description: "Research on advanced ML algorithms for pattern recognition"
          },
          {
            name: "Blockchain Application",
            technology: "Solidity, Web3.js, React",
            startDate: "2024-02-01",
            progress: 40,
            description: "Developing a decentralized application for supply chain"
          }
        ]
      },
      certifications: {
        completed: [
          {
            name: "AWS Solutions Architect",
            platform: "Amazon Web Services",
            date: "2024-01-15",
            score: 920,
            maxScore: 1000,
            domain: "Cloud Computing"
          },
          {
            name: "Machine Learning Specialization",
            platform: "Coursera",
            date: "2023-12-20",
            score: 95,
            maxScore: 100,
            domain: "Artificial Intelligence"
          },
          {
            name: "Full Stack Development",
            platform: "Udemy",
            date: "2023-11-15",
            score: 98,
            maxScore: 100,
            domain: "Web Development"
          },
          {
            name: "Cybersecurity Fundamentals",
            platform: "Cisco",
            date: "2023-10-20",
            score: 88,
            maxScore: 100,
            domain: "Security"
          }
        ],
        ongoing: [
          {
            name: "Google Cloud Professional",
            platform: "Google Cloud",
            startDate: "2024-02-01",
            progress: 60,
            domain: "Cloud Computing",
            expectedCompletion: "2024-04-01"
          }
        ]
      },
      mentorFeedback: [
        {
          mentor: "Dr. Dipansha Kumari",
          role: "Professor, Computer Science",
          feedback: "Demonstrates exceptional problem-solving abilities and innovative thinking. Shows great potential in artificial intelligence and machine learning domains.",
          date: "2024-02-01",
          rating: 4.8
        },
        {
          mentor: "Prof. Kavitha R",
          role: "HOD, Computer Science",
          feedback: "Outstanding leadership qualities and technical expertise. Consistently delivers high-quality projects and maintains excellent academic performance.",
          date: "2024-01-15",
          rating: 4.9
        }
      ]
    },
    goals: [
      { id: 1, title: 'Improve GPA', target: 9.8, current: 8.8 },
      { id: 2, title: 'Attend Workshops', target: 5, current: 2 }
    ],
    attendance: 92,
    activities: [
      { name: 'Hackathons', count: 3 },
      { name: 'Seminars', count: 4 },
      { name: 'Workshops', count: 2 },
      { name: 'Sports Events', count: 5 }
    ],
    achievements: [
      {
        category: "Academic Achievements",
        icon: "🎓",
        items: [
          { id: 1, title: "Top 5% of Class", date: "2024-02-15", description: "Consistently maintained high academic performance" },
          { id: 2, title: "Best in Mathematics Award", date: "2024-01-20", description: "Awarded by DR. Dipansha Kumari for exceptional performance" },
          { id: 3, title: "Merit Scholarship", date: "2023-12-10", description: "Received college merit scholarship for academic excellence" },
          { id: 4, title: "Dean's List", date: "2023-11-30", description: "Featured on Dean's List for Fall 2023" }
        ]
      },
      {
        category: "Competitions & Contests",
        icon: "🏆",
        items: [
          { id: 5, title: "Smart India Hackathon Finalist", date: "2024-01-15", description: "Team reached finals in SIH 2024" },
          { id: 6, title: "CodeForces Specialist", date: "2023-12-20", description: "Achieved specialist rating (1400+) on CodeForces" },
          { id: 7, title: "Inter-College Debate Winner", date: "2023-11-25", description: "First place in technical debate competition" }
        ]
      },
      {
        category: "Technical & Project Achievements",
        icon: "💻",
        items: [
          { id: 8, title: "Best Project Award - StudentHub", date: "2024-02-01", description: "Developed comprehensive student management system" },
          { id: 9, title: "Machine Learning Project", date: "2023-12-15", description: "Built AI-powered attendance system using facial recognition" },
          { id: 10, title: "Open Source Contribution", date: "2023-11-10", description: "Contributed to major open source project" }
        ]
      },
      {
        category: "Leadership & Community",
        icon: "🌍",
        items: [
          { id: 11, title: "Technical Club Lead", date: "2024-01-05", description: "Leading college technical club activities" },
          { id: 12, title: "Workshop Organizer", date: "2023-12-05", description: "Organized Python workshop for juniors" },
          { id: 13, title: "Google DSC Core Member", date: "2023-11-15", description: "Active member of Google Developer Student Clubs" }
        ]
      },
      {
        category: "Certifications & Skills",
        icon: "🗣️",
        items: [
          { id: 14, title: "AWS Cloud Practitioner", date: "2024-02-10", description: "Certified AWS Cloud Practitioner" },
          { id: 15, title: "Google Data Analytics", date: "2024-01-25", description: "Completed Google Data Analytics Professional Certificate" },
          { id: 16, title: "IELTS Score: 7.5", date: "2023-12-01", description: "Achieved overall band score of 7.5 in IELTS" }
        ]
      }
    ],
    comparisonData: {
      currentStudent: {
        name: "Current Student",
        section: "D",
        department: "Computer Science",
        subjects: {
          Mathematics: 92,
          Python: 95,
          Electrical: 88,
          Chemistry: 85,
          English: 90,
          SFH: 89,
          CIP: 87,
          CEAD: 86,
          Makerspace: 96
        }
      },
      classAverages: {
        Mathematics: 85,
        Python: 82,
        Electrical: 80,
        Chemistry: 78,
        English: 85,
        SFH: 83,
        CIP: 80,
        CEAD: 79,
        Makerspace: 84
      },
      topPerformers: {
        Mathematics: 98,
        Python: 97,
        Electrical: 95,
        Chemistry: 94,
        English: 96,
        SFH: 95,
        CIP: 93,
        CEAD: 92,
        Makerspace: 96
      },
      sections: ["A", "B", "C", "D"],
      departments: ["Computer Science", "Electronics", "Mechanical", "Civil"],
      sectionAverages: {
        A: { 
          Mathematics: 88, Python: 86, Electrical: 84, Chemistry: 83, 
          English: 87, SFH: 85, CIP: 86, CEAD: 84, Makerspace: 88 
        },
        B: { 
          Mathematics: 86, Python: 84, Electrical: 82, Chemistry: 81, 
          English: 85, SFH: 83, CIP: 84, CEAD: 82, Makerspace: 86 
        },
        C: { 
          Mathematics: 87, Python: 85, Electrical: 83, Chemistry: 82, 
          English: 86, SFH: 84, CIP: 85, CEAD: 83, Makerspace: 87 
        },
        D: { 
          Mathematics: 85, Python: 83, Electrical: 81, Chemistry: 80, 
          English: 84, SFH: 82, CIP: 83, CEAD: 81, Makerspace: 85 
        }
      },
      departmentAverages: {
        "Computer Science": { 
          Mathematics: 88, Python: 90, Electrical: 85, Chemistry: 84,
          English: 88, SFH: 87, CIP: 89, CEAD: 86, Makerspace: 89
        },
        "Electronics": { 
          Mathematics: 86, Python: 82, Electrical: 88, Chemistry: 83,
          English: 85, SFH: 84, CIP: 86, CEAD: 85, Makerspace: 87
        },
        "Mechanical": { 
          Mathematics: 84, Python: 80, Electrical: 86, Chemistry: 85,
          English: 83, SFH: 85, CIP: 84, CEAD: 83, Makerspace: 85
        },
        "Civil": { 
          Mathematics: 82, Python: 78, Electrical: 80, Chemistry: 86,
          English: 82, SFH: 83, CIP: 82, CEAD: 84, Makerspace: 83
        }
      },
      students: [
        {
          id: "CS001",
          name: "John Doe",
          section: "D",
          department: "Computer Science",
          subjects: {
            Mathematics: 94, Python: 96, Electrical: 89, Chemistry: 87,
            English: 92, SFH: 90, CIP: 88, CEAD: 87, Makerspace: 93
          }
        },
        {
          id: "CS002",
          name: "Jane Smith",
          section: "A",
          department: "Computer Science",
          subjects: {
            Mathematics: 96, Python: 98, Electrical: 92, Chemistry: 90,
            English: 94, SFH: 93, CIP: 91, CEAD: 89, Makerspace: 95
          }
        },
        {
          id: "EC001",
          name: "Mike Johnson",
          section: "B",
          department: "Electronics",
          subjects: {
            Mathematics: 88, Python: 85, Electrical: 94, Chemistry: 86,
            English: 89, SFH: 87, CIP: 88, CEAD: 86, Makerspace: 90
          }
        }
      ]
    },
    notifications: {
      unreadCount: 8,
      categories: {
        academic: {
          icon: "🎓",
          title: "Academic Notifications",
          items: [
            {
              id: 1,
              title: "Mid-Semester Results Published",
              message: "Your results for mid-semester examinations are now available.",
              date: "2024-03-01",
              isRead: false,
              priority: "high"
            },
            {
              id: 2,
              title: "Python Project Deadline",
              message: "Project submission deadline is approaching. Due on March 15th.",
              date: "2024-03-05",
              isRead: false,
              priority: "high"
            },
            {
              id: 3,
              title: "End Semester Exam Schedule",
              message: "The exam schedule for the current semester has been published.",
              date: "2024-03-02",
              isRead: true,
              priority: "medium"
            },
            {
              id: 4,
              title: "Mathematics Class Rescheduled",
              message: "Tomorrow's Mathematics class has been rescheduled to 2 PM.",
              date: "2024-03-04",
              isRead: false,
              priority: "medium"
            }
          ]
        },
        administrative: {
          icon: "📢",
          title: "Administrative Notices",
          items: [
            {
              id: 5,
              title: "Semester Fee Due",
              message: "Last date for semester fee payment is March 20th.",
              date: "2024-03-01",
              isRead: false,
              priority: "high"
            },
            {
              id: 6,
              title: "Internship Documents Required",
              message: "Please submit your internship completion certificate by March 15th.",
              date: "2024-03-03",
              isRead: true,
              priority: "medium"
            }
          ]
        },
        projectInternship: {
          icon: "🛠️",
          title: "Project & Internship Alerts",
          items: [
            {
              id: 7,
              title: "New Internship Opportunity",
              message: "Google Summer Internship applications are now open.",
              date: "2024-03-02",
              isRead: false,
              priority: "high"
            },
            {
              id: 8,
              title: "Project Feedback",
              message: "DR. Dipansha Kumari has provided feedback on your project.",
              date: "2024-03-01",
              isRead: false,
              priority: "medium"
            }
          ]
        },
        events: {
          icon: "🧠",
          title: "Events & Activities",
          items: [
            {
              id: 9,
              title: "AI Workshop",
              message: "Register for the upcoming AI Workshop on March 10th.",
              date: "2024-03-03",
              isRead: true,
              priority: "medium"
            },
            {
              id: 10,
              title: "Hackathon Registration",
              message: "Smart India Hackathon registration closes in 2 days.",
              date: "2024-03-04",
              isRead: false,
              priority: "high"
            }
          ]
        },
        certificates: {
          icon: "📜",
          title: "Certificate & Achievement Alerts",
          items: [
            {
              id: 11,
              title: "New Certificate Available",
              message: "Your AWS Cloud Practitioner certificate is ready for download.",
              date: "2024-03-02",
              isRead: false,
              priority: "medium"
            },
            {
              id: 12,
              title: "Academic Excellence Award",
              message: "Congratulations! You've been selected for the Academic Excellence Award.",
              date: "2024-03-01",
              isRead: false,
              priority: "high"
            }
          ]
        },
        personal: {
          icon: "🧾",
          title: "Personalized Notifications",
          items: [
            {
              id: 13,
              title: "Complete Your Profile",
              message: "Please update your profile with internship experiences.",
              date: "2024-03-03",
              isRead: true,
              priority: "low"
            },
            {
              id: 14,
              title: "Pending Tasks",
              message: "You have 3 unsubmitted assignments.",
              date: "2024-03-04",
              isRead: false,
              priority: "high"
            }
          ]
        }
      }
    }
  });

  const [showAttendanceModal, setShowAttendanceModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Add these state declarations after other useState declarations at the component level
  const [activeSettingsSection, setActiveSettingsSection] = useState('account');
  const [showSettingsSaveSuccess, setShowSettingsSaveSuccess] = useState(false);

  // Add these state declarations after other useState declarations at the component level
  const [settingsState, setSettingsState] = useState({
    account: {
      displayName: studentData.name || '',
      email: studentData.email || '',
      phoneNumber: '+91 9876543210',
      twoFactorEnabled: false
    },
    notifications: {
      channels: {
        email: true,
        sms: true,
        inApp: true
      },
      types: {
        academic: true,
        events: true,
        administrative: true,
        opportunities: true
      },
      frequency: 'instant'
    },
    customization: {
      language: 'en',
      fontSize: 'medium',
      contrast: 'normal'
    },
    privacy: {
      profileVisibility: 'friends',
      activeSessions: [
        { id: 1, device: 'Chrome - Windows', status: 'Current session' },
        { id: 2, device: 'Mobile App - Android', status: 'Last active: 2 hours ago' }
      ]
    },
    connections: {
      google: true,
      github: false,
      linkedin: false
    },
    application: {
      defaultLandingPage: 'dashboard',
      autoSave: true,
      deadlineReminders: true
    }
  });

  // Add these handler functions before renderSettings
  const handleSettingsChange = (section, field, value) => {
    setSettingsState(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleNestedSettingsChange = (section, parent, field, value) => {
    setSettingsState(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [parent]: {
          ...prev[section][parent],
          [field]: value
        }
      }
    }));
  };

  const handlePasswordChange = () => {
    // Add password change dialog logic here
    console.log('Password change requested');
  };

  const handleSessionLogout = (sessionId) => {
    setSettingsState(prev => ({
      ...prev,
      privacy: {
        ...prev.privacy,
        activeSessions: prev.privacy.activeSessions.filter(session => session.id !== sessionId)
      }
    }));
  };

  const handleAccountDelete = () => {
    // Add confirmation dialog logic here
    console.log('Account deletion requested');
  };

  const handleDataDownload = () => {
    // Add data download logic here
    console.log('Data download requested');
  };

  const handleConnectionToggle = (platform) => {
    setSettingsState(prev => ({
      ...prev,
      connections: {
        ...prev.connections,
        [platform]: !prev.connections[platform]
      }
    }));
  };

  // Add sample events data
  const events = [
    { date: new Date(2024, 4, 30), title: 'Mathematics Quiz', type: 'exam' },
    { date: new Date(2024, 4, 31), title: 'Python Project Submission', type: 'submission' },
    { date: new Date(2024, 5, 2), title: 'Chemistry Lab', type: 'lab' },
    { date: new Date(2024, 5, 5), title: 'Mini Project Exhibition BE 2 Sem', type: 'exhibition' },
    { date: new Date(2024, 5, 7), title: 'Holiday', type: 'holiday' }
  ];

  // Add sample class-wise attendance data
  const classAttendance = [
    { subject: 'Mathematics', present: 45, total: 48, percentage: 93.75 },
    { subject: 'Python', present: 42, total: 45, percentage: 93.33 },
    { subject: 'Electrical', present: 38, total: 42, percentage: 90.48 },
    { subject: 'Chemistry', present: 40, total: 45, percentage: 88.89 },
    { subject: 'English', present: 44, total: 48, percentage: 91.67 }
  ];

  // Function to check if a date has events
  const hasEvents = (date) => {
    return events.some(event => 
      event.date.getFullYear() === date.getFullYear() &&
      event.date.getMonth() === date.getMonth() &&
      event.date.getDate() === date.getDate()
    );
  };

  // Function to get events for a date
  const getEvents = (date) => {
    return events.filter(event => 
      event.date.getFullYear() === date.getFullYear() &&
      event.date.getMonth() === date.getMonth() &&
      event.date.getDate() === date.getDate()
    );
  };

  // Update the theme configuration
  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: darkMode ? '#90caf9' : '#1976d2',
        light: darkMode ? '#e3f2fd' : '#42a5f5',
        dark: darkMode ? '#42a5f5' : '#1565c0',
      },
      secondary: {
        main: darkMode ? '#ce93d8' : '#9c27b0',
        light: darkMode ? '#f3e5f5' : '#ba68c8',
        dark: darkMode ? '#ab47bc' : '#7b1fa2',
      },
      background: {
        default: darkMode ? '#121212' : '#f5f5f5',
        paper: darkMode ? '#1e1e1e' : '#ffffff',
      },
      text: {
        primary: darkMode ? '#ffffff' : '#000000',
        secondary: darkMode ? '#b0b0b0' : '#666666',
      },
    },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            transition: 'background-color 0.3s, color 0.3s',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            transition: 'background-color 0.3s, color 0.3s',
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            borderColor: darkMode ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.12)',
          },
        },
      },
      MuiListItem: {
        styleOverrides: {
          root: {
            '&.Mui-selected': {
              backgroundColor: darkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)',
            },
          },
        },
      },
    },
  });

  const navigate = useNavigate();

  useEffect(() => {
    // Check authentication
    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    // Load student data
    const userData = authService.getCurrentUser();
    console.log('Raw userData:', userData);

    if (userData) {
      // First set the basic user data we have from login
      setStudentData(prev => ({
        ...prev,  // Preserve all existing state
        name: userData.name || '',
        email: userData.email || '',
        id: userData.id || '',
        // Add performance data without modifying other state properties
        performance: {
          ...prev.performance,  // Preserve any existing performance data
          peerComparison: {
            departmentRank: 5,
            totalStudents: 120,
            competitiveExams: [
              { exam: "GATE Mock Test", rank: 15, totalParticipants: 500, date: "2024-02-15" },
              { exam: "Coding Competition", rank: 8, totalParticipants: 200, date: "2024-01-20" },
              { exam: "Hackathon 2024", rank: 3, totalParticipants: 150, date: "2024-01-10" },
              { exam: "Technical Quiz", rank: 1, totalParticipants: 80, date: "2023-12-15" }
            ]
          },
          projectWork: {
            completed: [
              {
                name: "AI-Powered Attendance System",
                technology: "Python, OpenCV, TensorFlow",
                completion: "2024-02-01",
                grade: "A+",
                description: "Facial recognition based attendance system with 98% accuracy"
              },
              {
                name: "E-Commerce Platform",
                technology: "MERN Stack",
                completion: "2024-01-15",
                grade: "A",
                description: "Full-stack e-commerce solution with payment integration"
              },
              {
                name: "Smart Home Automation",
                technology: "IoT, Arduino, React Native",
                completion: "2023-12-20",
                grade: "A+",
                description: "IoT-based home automation system with mobile app control"
              },
              {
                name: "Data Analytics Dashboard",
                technology: "Python, React, D3.js",
                completion: "2023-11-30",
                grade: "A",
                description: "Interactive dashboard for business analytics"
              }
            ],
            ongoing: [
              {
                name: "Machine Learning Research",
                technology: "Python, Scikit-learn, PyTorch",
                startDate: "2024-01-01",
                progress: 65,
                description: "Research on advanced ML algorithms for pattern recognition"
              },
              {
                name: "Blockchain Application",
                technology: "Solidity, Web3.js, React",
                startDate: "2024-02-01",
                progress: 40,
                description: "Developing a decentralized application for supply chain"
              }
            ]
          },
          certifications: {
            completed: [
              {
                name: "AWS Solutions Architect",
                platform: "Amazon Web Services",
                date: "2024-01-15",
                score: 920,
                maxScore: 1000,
                domain: "Cloud Computing"
              },
              {
                name: "Machine Learning Specialization",
                platform: "Coursera",
                date: "2023-12-20",
                score: 95,
                maxScore: 100,
                domain: "Artificial Intelligence"
              },
              {
                name: "Full Stack Development",
                platform: "Udemy",
                date: "2023-11-15",
                score: 98,
                maxScore: 100,
                domain: "Web Development"
              },
              {
                name: "Cybersecurity Fundamentals",
                platform: "Cisco",
                date: "2023-10-20",
                score: 88,
                maxScore: 100,
                domain: "Security"
              }
            ],
            ongoing: [
              {
                name: "Google Cloud Professional",
                platform: "Google Cloud",
                startDate: "2024-02-01",
                progress: 60,
                domain: "Cloud Computing",
                expectedCompletion: "2024-04-01"
              }
            ]
          },
          mentorFeedback: [
            {
              mentor: "Dr. Dipansha Kumari",
              role: "Professor, Computer Science",
              feedback: "Demonstrates exceptional problem-solving abilities and innovative thinking. Shows great potential in artificial intelligence and machine learning domains.",
              date: "2024-02-01",
              rating: 4.8
            },
            {
              mentor: "Prof. Kavitha R",
              role: "HOD, Computer Science",
              feedback: "Outstanding leadership qualities and technical expertise. Consistently delivers high-quality projects and maintains excellent academic performance.",
              date: "2024-01-15",
              rating: 4.9
            }
          ]
        }
      }));

      // Then try to fetch additional details
      const fetchStudentDetails = async () => {
        try {
          const details = await studentService.getStudentDetails(userData.id);
          console.log('Fetched student details:', details);

          if (details) {
            setStudentData(prev => ({
              ...prev,  // Preserve all existing state
              name: details.studentFullName || userData.name || prev.name,
              email: details.studentMailId || userData.email || prev.email,
              branch: details.branch || prev.department,
              roll_no: details.roll_no || prev.rollNo,
              student_id: details.college_id || prev.studentId,
              father_name: details.father_name || prev.fatherName,
              father_email: details.father_email || prev.fatherEmail,
              father_mobile: details.father_mobile || prev.fatherMobile,
              // Keep all existing data including courses and performance
              semesterData: prev.semesterData,
              performance: {
                ...prev.performance,  // Keep existing performance data
                academic: details.performance?.academic || prev.performance?.academic,
                behavioral: details.performance?.behavioral || prev.performance?.behavioral
              }
            }));
          }
        } catch (error) {
          console.error('Error fetching student details:', error);
          // Keep showing the basic user data we already set
        }
      };

      fetchStudentDetails();
    }
  }, [navigate]);

  const handleLogout = () => {
    authService.logout();
  };

  const performanceData = [
    { subject: 'Academic', value: studentData.performance.academic.percentage },
    { subject: 'Sports', value: studentData.performance.sports },
    { subject: 'Co-curricular', value: studentData.performance.cocurricular },
    { subject: 'Extra-curricular', value: studentData.performance.extracurricular },
  ];

  const handleSort = (key) => {
    const direction = sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc';
    setSortConfig({ key, direction });

    const sortedCourses = [...studentData.courses].sort((a, b) => {
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
      return 0;
    });

    setStudentData(prev => ({ ...prev, courses: sortedCourses }));
  };

  const tabs = [
    { label: 'Dashboard', icon: <DashboardIcon /> },
    { label: 'Profile', icon: <PersonIcon /> },
    { label: 'Courses', icon: <SchoolIcon /> },
    { label: 'Achievements', icon: <AchievementsIcon /> },
    { label: 'Compare', icon: <CompareArrowsIcon /> },
    { label: 'Performance', icon: <AssessmentIcon /> },
    { label: 'Notifications', icon: <NotificationsIcon /> },
    { label: 'Settings', icon: <SettingsIcon /> }
  ];

  const renderProfile = () => (
    <Paper sx={{ 
      p: 3, 
      borderRadius: '12px',
      backgroundColor: theme.palette.background.paper,
      transition: 'background-color 0.3s'
    }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
        <Box sx={{ position: 'relative' }}>
        <Avatar
          sx={{
            width: 120,
            height: 120,
            bgcolor: theme.palette.primary.main,
            fontSize: '3rem',
              mr: 3,
              color: theme.palette.primary.contrastText
          }}
          >
          {studentData.name ? studentData.name[0] : 'S'}
        </Avatar>
          <IconButton
            color="primary"
            aria-label="upload picture"
            component="label"
            sx={{
              position: 'absolute',
              bottom: 0,
              right: 12,
              backgroundColor: theme.palette.background.paper,
              '&:hover': {
                backgroundColor: darkMode 
                  ? 'rgba(255, 255, 255, 0.08)'
                  : 'rgba(0, 0, 0, 0.08)',
              },
              boxShadow: theme.shadows[2],
            }}
          >
            <input hidden accept="image/*" type="file" />
            <PhotoCameraIcon />
          </IconButton>
        </Box>
        <Box>
          <Typography variant="h4" gutterBottom color="textPrimary">
            {studentData.name || 'Student Name'}
          </Typography>
          <Typography variant="subtitle1" color="textSecondary">
            USN: {studentData.usn || 'Not Available'}
          </Typography>
          <Typography variant="subtitle1" color="textSecondary">
            Roll No: {studentData.roll_no || 'Not Available'}
          </Typography>
          <Chip
            label={`${2 || 'N/A'} Semester`}
            color="primary"
            sx={{ mr: 1, mt: 1 }}
          />
          <Chip
            label={`Section ${"D" || 'N/A'}`}
            color="secondary"
            sx={{ mt: 1 }}
          />
        </Box>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <List>
            <ListItem>
              <ListItemText
                primary={
                  <Typography variant="subtitle1" color="textPrimary">
                    Department/Branch
                  </Typography>
                }
                secondary={
                  <Typography variant="body2" color="textSecondary">
                    {studentData.branch || 'Not Available'}
                  </Typography>
                }
              />
            </ListItem>
            <Divider sx={{ borderColor: darkMode ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.12)' }} />
            <ListItem>
              <ListItemText
                primary={
                  <Typography variant="subtitle1" color="textPrimary">
                    College ID
                  </Typography>
                }
                secondary={
                  <Typography variant="body2" color="textSecondary">
                    {studentData.student_id || 'Not Available'}
                  </Typography>
                }
              />
            </ListItem>
            <Divider sx={{ borderColor: darkMode ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.12)' }} />
            <ListItem>
              <ListItemText
                primary={
                  <Typography variant="subtitle1" color="textPrimary">
                    Email
                  </Typography>
                }
                secondary={
                  <Typography variant="body2" color="textSecondary">
                    {studentData.email || 'Not Available'}
                  </Typography>
                }
              />
            </ListItem>
          </List>
        </Grid>
        <Grid item xs={12} md={6}>
          <List>
            <ListItem>
              <ListItemText
                primary={
                  <Typography variant="subtitle1" color="textPrimary">
                    Father's Name
                  </Typography>
                }
                secondary={
                  <Typography variant="body2" color="textSecondary">
                    {studentData.father_name || 'Not Available'}
                  </Typography>
                }
              />
            </ListItem>
            <Divider sx={{ borderColor: darkMode ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.12)' }} />
            <ListItem>
              <ListItemText
                primary={
                  <Typography variant="subtitle1" color="textPrimary">
                    Father's Mobile
                  </Typography>
                }
                secondary={
                  <Typography variant="body2" color="textSecondary">
                    {studentData.father_mobile || 'Not Available'}
                  </Typography>
                }
              />
            </ListItem>
            <Divider sx={{ borderColor: darkMode ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.12)' }} />
            <ListItem>
              <ListItemText
                primary={
                  <Typography variant="subtitle1" color="textPrimary">
                    Father's Email
                  </Typography>
                }
                secondary={
                  <Typography variant="body2" color="textSecondary">
                    {studentData.father_email || 'Not Available'}
                  </Typography>
                }
              />
            </ListItem>
          </List>
        </Grid>
      </Grid>
    </Paper>
  );

  const renderCourses = () => (
    <Box>
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'flex-end' }}>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Select Semester</InputLabel>
          <Select
            value={selectedSemester}
            onChange={(e) => setSelectedSemester(e.target.value)}
            label="Select Semester"
          >
            <MenuItem value={1}>Semester 1</MenuItem>
            <MenuItem value={2}>Semester 2</MenuItem>
          </Select>
        </FormControl>
      </Box>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <TableSortLabel
                  active={sortConfig.key === 'name'}
                  direction={sortConfig.key === 'name' ? sortConfig.direction : 'asc'}
                  onClick={() => handleSort('name')}
                >
                  Course Name
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortConfig.key === 'instructor'}
                  direction={sortConfig.key === 'instructor' ? sortConfig.direction : 'asc'}
                  onClick={() => handleSort('instructor')}
                >
                  Instructor
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortConfig.key === 'grade'}
                  direction={sortConfig.key === 'grade' ? sortConfig.direction : 'asc'}
                  onClick={() => handleSort('grade')}
                >
                  Grade
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortConfig.key === 'score'}
                  direction={sortConfig.key === 'score' ? sortConfig.direction : 'asc'}
                  onClick={() => handleSort('score')}
                >
                  Score
                </TableSortLabel>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {(studentData.semesterData[selectedSemester]?.courses || []).map((course) => (
              <TableRow key={course.id}>
                <TableCell>{course.name}</TableCell>
                <TableCell>{course.instructor}</TableCell>
                <TableCell>{course.grade}</TableCell>
                <TableCell>{course.score}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );

  const renderAchievements = () => (
    <Box sx={{ p: 2 }}>
      {studentData.achievements.map((category) => (
        <Paper 
          key={category.category} 
          sx={{ 
            p: 3, 
            mb: 3, 
            borderRadius: '12px',
            background: darkMode 
              ? `linear-gradient(135deg, ${theme.palette.background.paper} 0%, rgba(66, 66, 66, 0.7) 100%)`
              : 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
            backdropFilter: 'blur(10px)',
            boxShadow: darkMode 
              ? '0 4px 20px rgba(0,0,0,0.3)'
              : '0 4px 20px rgba(0,0,0,0.1)',
            transition: 'all 0.3s ease'
          }}
        >
          <Typography variant="h5" gutterBottom sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 1,
            color: theme.palette.text.primary
          }}>
            <span>{category.icon}</span>
            {category.category}
          </Typography>
          <Grid container spacing={2}>
            {category.items.map((achievement) => (
              <Grid item xs={12} md={6} key={achievement.id}>
                <Box 
                  sx={{ 
                    p: 2, 
                    border: '1px solid',
                    borderColor: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                    borderRadius: 2,
                    backgroundColor: darkMode 
                      ? 'rgba(255,255,255,0.05)'
                      : 'rgba(255,255,255,0.8)',
                    '&:hover': {
                      boxShadow: darkMode 
                        ? '0 4px 12px rgba(0,0,0,0.3)'
                        : '0 4px 12px rgba(0,0,0,0.1)',
                      transform: 'translateY(-2px)',
                      transition: 'all 0.3s ease',
                      backgroundColor: darkMode 
                        ? 'rgba(255,255,255,0.08)'
                        : 'rgba(255,255,255,0.9)'
                    }
                  }}
                >
                  <Typography 
                    variant="h6" 
                    color="primary" 
                    gutterBottom
                    sx={{
                      color: theme.palette.primary.main,
                      fontWeight: 500
                    }}
                  >
                    {achievement.title}
                  </Typography>
                  <Typography 
                    variant="body2" 
                    sx={{ 
                      color: theme.palette.text.secondary,
                      mb: 1
                    }}
                  >
                    {achievement.description}
                  </Typography>
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      color: theme.palette.text.secondary,
                      opacity: 0.8
                    }}
                  >
                    {new Date(achievement.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Paper>
      ))}
    </Box>
  );

  const getComparisonData = () => {
    switch (comparisonType) {
      case 'class':
        return [
          {
            name: 'Your Score',
            score: studentData.comparisonData.currentStudent.subjects[selectedSubject]
          },
          {
            name: 'Class Average',
            score: studentData.comparisonData.classAverages[selectedSubject]
          },
          {
            name: 'Top Score',
            score: studentData.comparisonData.topPerformers[selectedSubject]
          }
        ];
      case 'section':
        return Object.entries(studentData.comparisonData.sectionAverages).map(([section, scores]) => ({
          name: `Section ${section}`,
          score: scores[selectedSubject] || 0,
          isCurrentSection: section === studentData.comparisonData.currentStudent.section
        }));
      case 'department':
        return Object.entries(studentData.comparisonData.departmentAverages).map(([dept, scores]) => ({
          name: dept,
          score: scores[selectedSubject] || 0,
          isCurrentDept: dept === studentData.comparisonData.currentStudent.department
        }));
      case 'individual':
        if (!selectedEntity) return [];
        const selectedStudent = studentData.comparisonData.students.find(s => s.id === selectedEntity);
        return [
          {
            name: 'Your Score',
            score: studentData.comparisonData.currentStudent.subjects[selectedSubject]
          },
          {
            name: selectedStudent ? selectedStudent.name : 'Selected Student',
            score: selectedStudent ? selectedStudent.subjects[selectedSubject] : 0
          }
        ];
      default:
        return [];
    }
  };

  const renderComparison = () => (
    <Box sx={{ p: 2 }}>
      <Paper sx={{ p: 3, mb: 3, borderRadius: '12px' }}>
        <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <CompareArrowsIcon /> Performance Comparison
        </Typography>

        {/* Filters */}
        <Grid container spacing={2} sx={{ mb: 4 }}>
          <Grid item xs={12} md={3}>
            <Box sx={{ minWidth: 120 }}>
              <Typography variant="subtitle2" gutterBottom>Select Subject</Typography>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '4px',
                  border: '1px solid #ccc'
                }}
              >
                {Object.keys(studentData.comparisonData.currentStudent.subjects).map(subject => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
            </Box>
          </Grid>
          <Grid item xs={12} md={3}>
            <Box sx={{ minWidth: 120 }}>
              <Typography variant="subtitle2" gutterBottom>Compare With</Typography>
              <select
                value={comparisonType}
                onChange={(e) => {
                  setComparisonType(e.target.value);
                  setSelectedEntity(''); // Reset selected entity when changing comparison type
                }}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '4px',
                  border: '1px solid #ccc'
                }}
              >
                <option value="class">Class Average</option>
                <option value="section">Section-wise</option>
                <option value="department">Department-wise</option>
                <option value="individual">Individual Student</option>
              </select>
            </Box>
          </Grid>
          {comparisonType === 'individual' && (
            <Grid item xs={12} md={6}>
              <Box sx={{ minWidth: 120 }}>
                <Typography variant="subtitle2" gutterBottom>Select Student</Typography>
                <select
                  value={selectedEntity}
                  onChange={(e) => setSelectedEntity(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '4px',
                    border: '1px solid #ccc'
                  }}
                >
                  <option value="">Select a student</option>
                  {studentData.comparisonData.students.map(student => (
                    <option key={student.id} value={student.id}>
                      {student.name} - {student.department} (Section {student.section})
                    </option>
                  ))}
                </select>
              </Box>
            </Grid>
          )}
        </Grid>

        {/* Comparison Chart */}
        <Box sx={{ height: 400, width: '100%' }}>
          <ResponsiveContainer>
            <BarChart
              data={getComparisonData()}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Bar dataKey="score" fill="#8884d8">
                {getComparisonData().map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.isCurrentSection || entry.isCurrentDept ? '#2ecc71' : 
                          entry.name === 'Your Score' ? '#2ecc71' :
                          entry.name === 'Top Score' ? '#e74c3c' : '#3498db'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Box>

        {/* Statistics */}
        <Grid container spacing={2} sx={{ mt: 3 }}>
          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="h6" color="primary">Your Score</Typography>
              <Typography variant="h4">
                {studentData.comparisonData.currentStudent.subjects[selectedSubject]}%
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="h6" color="primary">Class Average</Typography>
              <Typography variant="h4">
                {studentData.comparisonData.classAverages[selectedSubject]}%
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="h6" color="primary">Top Score</Typography>
              <Typography variant="h4">
                {studentData.comparisonData.topPerformers[selectedSubject]}%
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );

  const renderPerformance = () => (
    <Box sx={{ p: 2 }}>
      {/* Academic Performance Section */}
      <Paper sx={{ p: 3, mb: 3, borderRadius: '12px' }}>
        <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <span>📊</span> Academic Performance
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Box sx={{ textAlign: 'center', p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
              <Typography variant="h3" color="primary">
                {studentData.performance?.academic?.cgpa || 'N/A'}
              </Typography>
              <Typography variant="subtitle1">Current CGPA</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={8}>
            <LineChart
              width={500}
              height={200}
              data={studentData.performance?.academic?.semesterWise || []}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="semester" label={{ value: 'Semester', position: 'bottom' }} />
              <YAxis domain={[7, 10]} label={{ value: 'CGPA', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Line type="monotone" dataKey="cgpa" stroke="#8884d8" />
            </LineChart>
          </Grid>
        </Grid>
      </Paper>

      {/* Behavioral Metrics */}
      <Paper sx={{ p: 3, mb: 3, borderRadius: '12px' }}>
        <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <span>🧠</span> Behavioral Metrics
        </Typography>
        <Grid container spacing={2}>
          {Object.entries({
            punctuality: 88,
            achievements: 85,
            attendance: 92,
            assignmentSubmission: 95,
            classParticipation: 90,
            extracurricular: 87,
            leadership: 89,
            teamwork: 91
          }).map(([key, value]) => (
            <Grid item xs={6} md={3} key={key}>
              <Box sx={{ 
                textAlign: 'center', 
                p: 2, 
                border: '1px solid', 
                borderColor: 'divider', 
                borderRadius: 2,
                background: value >= 90 ? 'linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)' :
                           value >= 85 ? 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)' :
                           'linear-gradient(135deg, #fad0c4 0%, #ffd1ff 100%)',
                transition: 'transform 0.3s ease',
                '&:hover': {
                  transform: 'scale(1.02)'
                }
              }}>
                <Typography variant="h4" color="primary" sx={{ 
                  fontWeight: 'bold',
                  color: value >= 90 ? '#2c5e1e' :
                         value >= 85 ? '#1a5f7a' :
                         '#7a1a1a'
                }}>
                  {value}%
                </Typography>
                <Typography variant="subtitle2" sx={{ 
                  textTransform: 'capitalize',
                  color: value >= 90 ? '#2c5e1e' :
                         value >= 85 ? '#1a5f7a' :
                         '#7a1a1a',
                  fontWeight: 'medium'
                }}>
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </Typography>
                <Box sx={{ 
                  mt: 1,
                  width: '100%',
                  height: '4px',
                  bgcolor: 'rgba(0,0,0,0.1)',
                  borderRadius: '2px',
                  overflow: 'hidden'
                }}>
                  <Box sx={{ 
                    width: `${value}%`,
                    height: '100%',
                    bgcolor: value >= 90 ? '#2c5e1e' :
                            value >= 85 ? '#1a5f7a' :
                            '#7a1a1a',
                    transition: 'width 1s ease-in-out'
                  }} />
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Peer Comparison */}
      <Paper sx={{ p: 3, mb: 3, borderRadius: '12px' }}>
        <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <span>🏆</span> Academic Achievements
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Box sx={{ 
              p: 3, 
              border: '1px solid', 
              borderColor: 'divider', 
              borderRadius: 2,
              background: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
              textAlign: 'center'
            }}>
              <Typography variant="h6" gutterBottom>Department Ranking</Typography>
              <Typography variant="h2" sx={{ color: '#1a5f7a', fontWeight: 'bold' }}>
                {studentData.performance?.peerComparison?.departmentRank || 'N/A'}
              </Typography>
              <Typography variant="subtitle1" sx={{ color: '#1a5f7a' }}>
                out of {studentData.performance?.peerComparison?.totalStudents || 'N/A'} students
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={8}>
            <Box sx={{ p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
              <Typography variant="h6" gutterBottom>Competitive Exam Performance</Typography>
              <Grid container spacing={2}>
                {(studentData.performance?.peerComparison?.competitiveExams || []).map((exam, index) => (
                  <Grid item xs={12} sm={6} key={index}>
                    <Box sx={{ 
                      p: 2, 
                      borderRadius: 2,
                      bgcolor: 'background.paper',
                      boxShadow: 1
                    }}>
                      <Typography variant="subtitle1" fontWeight="bold">{exam.exam}</Typography>
                      <Typography variant="h6" color="primary">Rank: {exam.rank}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Out of {exam.totalParticipants} participants
                      </Typography>
                      <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                        {new Date(exam.date).toLocaleDateString()}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Projects Section */}
      <Paper sx={{ p: 3, mb: 3, borderRadius: '12px' }}>
        <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <span>💻</span> Projects
        </Typography>
        
        {/* Completed Projects */}
        <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>Completed Projects</Typography>
        <Grid container spacing={2}>
          {(studentData.performance?.projectWork?.completed || []).map((project, index) => (
            <Grid item xs={12} md={6} key={index}>
              <Box sx={{ 
                p: 2, 
                border: '1px solid', 
                borderColor: 'divider', 
                borderRadius: 2,
                height: '100%',
                bgcolor: 'background.paper',
                '&:hover': {
                  boxShadow: 3,
                  transform: 'translateY(-2px)',
                  transition: 'all 0.3s'
                }
              }}>
                <Typography variant="h6" color="primary">{project.name}</Typography>
                <Chip 
                  label={project.technology} 
                  size="small" 
                  sx={{ mt: 1, mb: 1 }}
                />
                <Typography variant="body2" sx={{ mt: 1 }}>{project.description}</Typography>
                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="caption" color="text.secondary">
                    Completed: {new Date(project.completion).toLocaleDateString()}
                  </Typography>
                  <Chip 
                    label={`Grade: ${project.grade}`}
                    color={project.grade === 'A+' ? 'success' : 'primary'}
                    size="small"
                  />
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Ongoing Projects */}
        <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>Ongoing Projects</Typography>
        <Grid container spacing={2}>
          {(studentData.performance?.projectWork?.ongoing || []).map((project, index) => (
            <Grid item xs={12} md={6} key={index}>
              <Box sx={{ 
                p: 2, 
                border: '1px solid', 
                borderColor: 'divider', 
                borderRadius: 2,
                height: '100%',
                bgcolor: 'background.paper',
                position: 'relative'
              }}>
                <Typography variant="h6" color="primary">{project.name}</Typography>
                <Chip 
                  label={project.technology} 
                  size="small" 
                  sx={{ mt: 1, mb: 1 }}
                />
                <Typography variant="body2">{project.description}</Typography>
                <Box sx={{ mt: 2 }}>
                  <Typography variant="caption" color="text.secondary">
                    Started: {new Date(project.startDate).toLocaleDateString()}
                  </Typography>
                  <Box sx={{ 
                    mt: 1,
                    width: '100%',
                    height: '4px',
                    bgcolor: 'rgba(0,0,0,0.1)',
                    borderRadius: '2px',
                    overflow: 'hidden'
                  }}>
                    <Box sx={{ 
                      width: `${project.progress}%`,
                      height: '100%',
                      bgcolor: 'primary.main',
                      transition: 'width 1s ease-in-out'
                    }} />
                  </Box>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                    Progress: {project.progress}%
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Certifications Section */}
      <Paper sx={{ p: 3, mb: 3, borderRadius: '12px' }}>
        <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <span>📜</span> Certifications
        </Typography>

        {/* Completed Certifications */}
        <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>Completed Certifications</Typography>
        <Grid container spacing={2}>
          {(studentData.performance?.certifications?.completed || []).map((cert, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Box sx={{ 
                p: 2, 
                border: '1px solid', 
                borderColor: 'divider', 
                borderRadius: 2,
                height: '100%',
                bgcolor: 'background.paper',
                '&:hover': {
                  boxShadow: 3,
                  transform: 'translateY(-2px)',
                  transition: 'all 0.3s'
                }
              }}>
                <Typography variant="subtitle1" fontWeight="bold">{cert.name}</Typography>
                <Typography variant="caption" color="text.secondary" display="block">
                  {cert.platform}
                </Typography>
                <Chip 
                  label={cert.domain} 
                  size="small" 
                  color="primary" 
                  sx={{ mt: 1, mb: 1 }}
                />
                <Typography variant="h6" color="primary" sx={{ mt: 1 }}>
                  {Math.round((cert.score / cert.maxScore) * 100)}%
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
                  Completed: {new Date(cert.date).toLocaleDateString()}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Ongoing Certifications */}
        <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>Ongoing Certifications</Typography>
        <Grid container spacing={2}>
          {(studentData.performance?.certifications?.ongoing || []).map((cert, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Box sx={{ 
                p: 2, 
                border: '1px solid', 
                borderColor: 'divider', 
                borderRadius: 2,
                height: '100%',
                bgcolor: 'background.paper'
              }}>
                <Typography variant="subtitle1" fontWeight="bold">{cert.name}</Typography>
                <Typography variant="caption" color="text.secondary" display="block">
                  {cert.platform}
                </Typography>
                <Chip 
                  label={cert.domain} 
                  size="small" 
                  color="secondary" 
                  sx={{ mt: 1, mb: 1 }}
                />
                <Box sx={{ mt: 2 }}>
                  <Typography variant="caption" color="text.secondary">Progress</Typography>
                  <Box sx={{ 
                    mt: 1,
                    width: '100%',
                    height: '4px',
                    bgcolor: 'rgba(0,0,0,0.1)',
                    borderRadius: '2px',
                    overflow: 'hidden'
                  }}>
                    <Box sx={{ 
                      width: `${cert.progress}%`,
                      height: '100%',
                      bgcolor: 'secondary.main',
                      transition: 'width 1s ease-in-out'
                    }} />
                  </Box>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                    {cert.progress}% Complete
                  </Typography>
                </Box>
                <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
                  Expected completion: {new Date(cert.expectedCompletion).toLocaleDateString()}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Mentor Feedback */}
      <Paper sx={{ p: 3, borderRadius: '12px' }}>
        <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <span>👨‍🏫</span> Mentor Feedback
        </Typography>
        <Grid container spacing={2}>
          {(studentData.performance?.mentorFeedback || []).map((feedback, index) => (
            <Grid item xs={12} md={6} key={index}>
              <Box sx={{ 
                p: 3, 
                border: '1px solid', 
                borderColor: 'divider', 
                borderRadius: 2,
                height: '100%',
                bgcolor: 'background.paper',
                position: 'relative'
              }}>
                <Typography variant="h6" gutterBottom>{feedback.mentor}</Typography>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                  {feedback.role}
                </Typography>
                <Typography 
                  variant="body1" 
                  sx={{ 
                    mt: 2, 
                    fontStyle: 'italic',
                    '&::before': { content: '"❝"', mr: 1, color: 'primary.main' },
                    '&::after': { content: '"❞"', ml: 1, color: 'primary.main' }
                  }}
                >
                  {feedback.feedback}
                </Typography>
                <Box sx={{ 
                  mt: 2, 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <Typography variant="caption" color="text.secondary">
                    {new Date(feedback.date).toLocaleDateString()}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Typography variant="subtitle2" color="primary" sx={{ mr: 1 }}>
                      Rating:
                    </Typography>
                    <Typography variant="subtitle1" color="primary" fontWeight="bold">
                      {feedback.rating}/5.0
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>
    </Box>
  );

  const renderNotifications = () => (
    <Box sx={{ p: 2 }}>
      {Object.entries(studentData.notifications.categories).map(([key, category]) => (
        <Paper 
          key={key} 
          sx={{ 
            p: 3, 
            mb: 3, 
            borderRadius: '12px',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <span>{category.icon}</span>
            {category.title}
          </Typography>

          <List>
            {category.items.map((notification) => (
              <ListItem
                key={notification.id}
                sx={{
                  mb: 1,
                  bgcolor: notification.isRead ? 'transparent' : 'action.hover',
                  borderRadius: 1,
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: '4px',
                    bgcolor: notification.priority === 'high' ? '#e74c3c' : 
                            notification.priority === 'medium' ? '#f39c12' : '#95a5a6',
                    borderRadius: '4px 0 0 4px'
                  }
                }}
              >
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="subtitle1" fontWeight={notification.isRead ? 'regular' : 'bold'}>
                        {notification.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {new Date(notification.date).toLocaleDateString()}
                      </Typography>
                    </Box>
                  }
                  secondary={
                    <Typography 
                      variant="body2" 
                      color="text.secondary"
                      sx={{ mt: 0.5 }}
                    >
                      {notification.message}
                    </Typography>
                  }
                />
                {!notification.isRead && (
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      bgcolor: 'primary.main',
                      ml: 2
                    }}
                  />
                )}
              </ListItem>
            ))}
          </List>
        </Paper>
      ))}
    </Box>
  );

  const renderSettings = () => {
    const handleSettingsSave = (section) => {
      setShowSettingsSaveSuccess(true);
      setTimeout(() => setShowSettingsSaveSuccess(false), 3000);
      // Here you would typically make an API call to save the settings
      console.log('Saving settings for section:', section, settingsState[section]);
    };

    const settingsSections = [
      {
        id: 'account',
        icon: <AccountIcon />,
        emoji: '👤',
        title: 'Account Settings',
        content: (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Display Name"
                value={settingsState.account.displayName}
                onChange={(e) => handleSettingsChange('account', 'displayName', e.target.value)}
                variant="outlined"
                margin="normal"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Email"
                value={settingsState.account.email}
                onChange={(e) => handleSettingsChange('account', 'email', e.target.value)}
                variant="outlined"
                margin="normal"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Phone Number"
                value={settingsState.account.phoneNumber}
                onChange={(e) => handleSettingsChange('account', 'phoneNumber', e.target.value)}
                variant="outlined"
                margin="normal"
              />
            </Grid>
            <Grid item xs={12}>
              <Button 
                variant="outlined" 
                color="primary" 
                sx={{ mt: 2 }}
                onClick={handlePasswordChange}
              >
                Change Password
              </Button>
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={settingsState.account.twoFactorEnabled}
                    onChange={(e) => handleSettingsChange('account', 'twoFactorEnabled', e.target.checked)}
                  />
                }
                label="Enable Two-Factor Authentication"
              />
            </Grid>
          </Grid>
        )
      },
      {
        id: 'notifications',
        icon: <NotificationsPreferenceIcon />,
        emoji: '📬',
        title: 'Notification Preferences',
        content: (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>Notification Channels</Typography>
              <FormGroup>
                {Object.entries(settingsState.notifications.channels).map(([key, value]) => (
                  <FormControlLabel
                    key={key}
                    control={
                      <Switch
                        checked={value}
                        onChange={(e) => handleNestedSettingsChange('notifications', 'channels', key, e.target.checked)}
                      />
                    }
                    label={`${key.charAt(0).toUpperCase() + key.slice(1)} Notifications`}
                  />
                ))}
              </FormGroup>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>Notification Types</Typography>
              <FormGroup>
                {Object.entries(settingsState.notifications.types).map(([key, value]) => (
                  <FormControlLabel
                    key={key}
                    control={
                      <Switch
                        checked={value}
                        onChange={(e) => handleNestedSettingsChange('notifications', 'types', key, e.target.checked)}
                      />
                    }
                    label={`${key.charAt(0).toUpperCase() + key.slice(1)} Updates`}
                  />
                ))}
              </FormGroup>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>Frequency</Typography>
              <RadioGroup
                value={settingsState.notifications.frequency}
                onChange={(e) => handleSettingsChange('notifications', 'frequency', e.target.value)}
              >
                <FormControlLabel value="instant" control={<Radio />} label="Instantly" />
                <FormControlLabel value="daily" control={<Radio />} label="Daily Digest" />
                <FormControlLabel value="weekly" control={<Radio />} label="Weekly Summary" />
              </RadioGroup>
            </Grid>
          </Grid>
        )
      },
      {
        id: 'customization',
        icon: <PaletteIcon />,
        emoji: '🎨',
        title: 'Profile Customization',
        content: (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={darkMode}
                    onChange={() => setDarkMode(!darkMode)}
                  />
                }
                label="Dark Mode"
              />
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Language</InputLabel>
                <Select
                  value={settingsState.customization.language}
                  onChange={(e) => handleSettingsChange('customization', 'language', e.target.value)}
                >
                  <MenuItem value="en">English</MenuItem>
                  <MenuItem value="hi">Hindi</MenuItem>
                  <MenuItem value="te">Telugu</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>Accessibility</Typography>
              <FormControl fullWidth>
                <InputLabel>Font Size</InputLabel>
                <Select
                  value={settingsState.customization.fontSize}
                  onChange={(e) => handleSettingsChange('customization', 'fontSize', e.target.value)}
                >
                  <MenuItem value="small">Small</MenuItem>
                  <MenuItem value="medium">Medium</MenuItem>
                  <MenuItem value="large">Large</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        )
      },
      {
        id: 'privacy',
        icon: <SecurityIcon />,
        emoji: '🛡️',
        title: 'Privacy & Security',
        content: (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Profile Visibility</InputLabel>
                <Select
                  value={settingsState.privacy.profileVisibility}
                  onChange={(e) => handleSettingsChange('privacy', 'profileVisibility', e.target.value)}
                >
                  <MenuItem value="public">Public</MenuItem>
                  <MenuItem value="friends">Friends Only</MenuItem>
                  <MenuItem value="private">Private</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom>Active Sessions</Typography>
              <List>
                {settingsState.privacy.activeSessions.map((session) => (
                  <ListItem key={session.id}>
                    <ListItemText
                      primary={session.device}
                      secondary={session.status}
                    />
                    <Button 
                      size="small"
                      onClick={() => handleSessionLogout(session.id)}
                    >
                      Logout
                    </Button>
                  </ListItem>
                ))}
              </List>
            </Grid>
            <Grid item xs={12}>
              <Button 
                variant="outlined" 
                color="primary" 
                sx={{ mr: 2 }}
                onClick={handleDataDownload}
              >
                Download My Data
              </Button>
              <Button 
                variant="outlined" 
                color="error"
                onClick={handleAccountDelete}
              >
                Delete Account
              </Button>
            </Grid>
          </Grid>
        )
      },
      {
        id: 'connections',
        icon: <LinkIcon />,
        emoji: '🌐',
        title: 'Connected Accounts',
        content: (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <List>
                {Object.entries(settingsState.connections).map(([platform, isConnected]) => (
                  <ListItem key={platform}>
                    <ListItemText 
                      primary={`${platform.charAt(0).toUpperCase() + platform.slice(1)} Account`}
                      secondary={isConnected ? 'Connected' : 'Not connected'}
                    />
                    <Button
                      variant={isConnected ? "outlined" : "contained"}
                      size="small"
                      onClick={() => handleConnectionToggle(platform)}
                    >
                      {isConnected ? 'Disconnect' : 'Connect'}
                    </Button>
                  </ListItem>
                ))}
              </List>
            </Grid>
          </Grid>
        )
      },
      {
        id: 'application',
        icon: <AppsIcon />,
        emoji: '📄',
        title: 'Application Settings',
        content: (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Default Landing Page</InputLabel>
                <Select
                  value={settingsState.application.defaultLandingPage}
                  onChange={(e) => handleSettingsChange('application', 'defaultLandingPage', e.target.value)}
                >
                  <MenuItem value="dashboard">Dashboard</MenuItem>
                  <MenuItem value="grades">Grades</MenuItem>
                  <MenuItem value="notifications">Notifications</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <FormGroup>
                <FormControlLabel
                  control={
                    <Switch
                      checked={settingsState.application.autoSave}
                      onChange={(e) => handleSettingsChange('application', 'autoSave', e.target.checked)}
                    />
                  }
                  label="Auto-save Drafts"
                />
                <FormControlLabel
                  control={
                    <Switch
                      checked={settingsState.application.deadlineReminders}
                      onChange={(e) => handleSettingsChange('application', 'deadlineReminders', e.target.checked)}
                    />
                  }
                  label="Deadline Reminders"
                />
              </FormGroup>
            </Grid>
          </Grid>
        )
      }
    ];

    return (
      <Box sx={{ p: 2 }}>
        <Grid container spacing={3}>
          {/* Settings Navigation */}
          <Grid item xs={12} md={3}>
            <Paper sx={{ p: 2, borderRadius: '12px' }}>
              <List>
                {settingsSections.map((section) => (
                  <ListItem
                    button
                    key={section.id}
                    selected={activeSettingsSection === section.id}
                    onClick={() => setActiveSettingsSection(section.id)}
                    sx={{
                      borderRadius: 1,
                      mb: 1,
                      '&.Mui-selected': {
                        bgcolor: 'primary.light',
                        '&:hover': {
                          bgcolor: 'primary.light',
                        }
                      }
                    }}
                  >
                    <ListItemIcon>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <span>{section.emoji}</span>
                        {section.icon}
                      </Box>
                    </ListItemIcon>
                    <ListItemText primary={section.title} />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>

          {/* Settings Content */}
          <Grid item xs={12} md={9}>
            <Paper sx={{ p: 3, borderRadius: '12px' }}>
              {settingsSections.map((section) => (
                <Box
                  key={section.id}
                  sx={{
                    display: activeSettingsSection === section.id ? 'block' : 'none'
                  }}
                >
                  <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <span>{section.emoji}</span>
                    {section.title}
                  </Typography>
                  <Box sx={{ mt: 3 }}>
                    {section.content}
                  </Box>
                  <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
                    <Button variant="outlined">Cancel</Button>
                    <Button
                      variant="contained"
                      startIcon={<SaveIcon />}
                      onClick={() => handleSettingsSave(section.id)}
                    >
                      Save Changes
                    </Button>
                  </Box>
                </Box>
              ))}
            </Paper>
          </Grid>
        </Grid>

        {/* Success Snackbar */}
        <Snackbar
          open={showSettingsSaveSuccess}
          autoHideDuration={3000}
          onClose={() => setShowSettingsSaveSuccess(false)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert
            severity="success"
            sx={{ display: 'flex', alignItems: 'center' }}
          >
            <CheckIcon sx={{ mr: 1 }} />
            Settings saved successfully!
          </Alert>
        </Snackbar>
      </Box>
    );
  };

  // Add this after other useState declarations
  const [selectedSemester, setSelectedSemester] = useState(1);

  // Add the handleDateChange function
  const handleDateChange = (date) => {
    console.log('Selected date:', date);
    console.log('Events for this date:', getEvents(date));
    setSelectedDate(date);
  };

  // Update the dashboard container styles
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box 
        className="dashboard-container"
        sx={{
          minHeight: '100vh',
          backgroundColor: theme.palette.background.default,
          color: theme.palette.text.primary,
          transition: 'background-color 0.3s, color 0.3s',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            mb: 4,
            pt: 3,
          }}>
            <Typography variant="h4">Welcome, {studentData.name || 'Student'}!</Typography>
            <Box>
              <Button 
                variant="outlined" 
                onClick={() => setDarkMode(!darkMode)} 
                sx={{ 
                  mr: 2,
                  color: theme.palette.text.primary,
                  borderColor: theme.palette.text.primary,
                  '&:hover': {
                    borderColor: theme.palette.text.primary,
                    backgroundColor: darkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)',
                  },
                }}
                startIcon={darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
              >
                {darkMode ? 'Light Mode' : 'Dark Mode'}
              </Button>
              <Button 
                variant="contained" 
                color="error" 
                onClick={handleLogout}
              >
                Logout
              </Button>
            </Box>
          </Box>

          <Paper sx={{ 
            width: '100%', 
            mb: 3,
            borderRadius: '8px',
            overflow: 'hidden',
            backgroundColor: theme.palette.background.paper,
            transition: 'background-color 0.3s',
          }}>
            <Tabs 
              value={activeTab} 
              onChange={(e, newValue) => setActiveTab(newValue)}
              variant="scrollable"
              scrollButtons="auto"
              allowScrollButtonsMobile
              sx={{
                borderBottom: 1,
                borderColor: 'divider',
                '& .MuiTab-root': {
                  minHeight: 64,
                  textTransform: 'none',
                  fontSize: '0.9rem',
                  fontWeight: 'medium',
                  transition: 'all 0.2s',
                  color: theme.palette.text.secondary,
                  '&:hover': {
                    backgroundColor: darkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)',
                  },
                  '&.Mui-selected': {
                  color: theme.palette.primary.main,
                  },
                },
                '& .MuiTabs-indicator': {
                  height: 3,
                  backgroundColor: theme.palette.primary.main,
                },
              }}
            >
              {tabs.map((tab) => (
                <Tab
                  key={tab.label}
                  label={
                    <Box sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: 1,
                      color: 'inherit',
                    }}>
                      {tab.icon}
                      <span>{tab.label}</span>
                    </Box>
                  }
                />
              ))}
            </Tabs>
          </Paper>

          <Box sx={{ mt: 3 }}>
            {activeTab === 0 && (
              <Grid container spacing={3}>
                {/* GPA Overview */}
                <Grid item xs={12} md={4}>
                  <Paper sx={{ 
                    p: 2, 
                    background: 'linear-gradient(135deg, #2c3e50 0%, #3498db 100%)',
                    color: 'white'
                  }}>
                    <Typography variant="h6">GPA Overview</Typography>
                    <Typography variant="h2" sx={{ my: 2, fontWeight: 'bold' }}>8.85</Typography>
                    <Typography variant="body2">
                      Current Semester
                    </Typography>
                  </Paper>
                </Grid>

                {/* Attendance Card - Now Clickable */}
                <Grid item xs={12} md={4}>
                  <Paper 
                    sx={{ 
                      p: 2, 
                      cursor: 'pointer',
                      transition: 'transform 0.2s, box-shadow 0.2s',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: 3
                      }
                    }}
                    onClick={() => setShowAttendanceModal(true)}
                  >
                    <Typography variant="h6">Attendance</Typography>
                    <Typography variant="h3" sx={{ my: 2 }}>{studentData.attendance}%</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Click to view class-wise attendance
                    </Typography>
                  </Paper>
                </Grid>

                {/* Activities and Goals Cards - Side by Side */}
                <Grid item xs={12} md={4}>
                  <Grid container spacing={2}>
                    {/* Activities Card */}
                    <Grid item xs={6}>
                      <Paper sx={{ 
                        p: 2, 
                        height: '100%',
                        background: 'linear-gradient(135deg, #2980b9 0%, #3498db 100%)',
                        color: 'white'
                      }}>
                        <Typography variant="h6" fontWeight="medium">Activities</Typography>
                    <Typography variant="h3" sx={{ my: 2 }}>
                      {studentData.activities.reduce((acc, curr) => acc + curr.count, 0)}
                    </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.9 }}>
                      Total Participations
                    </Typography>
                        <Box sx={{ mt: 2 }}>
                          {studentData.activities.map((activity, index) => (
                            <Box key={index} sx={{ mt: 1.5, display: 'flex', justifyContent: 'space-between' }}>
                              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                                {activity.name}
                              </Typography>
                              <Typography variant="body2" fontWeight="medium">
                                {activity.count}
                              </Typography>
                            </Box>
                          ))}
                        </Box>
                  </Paper>
                </Grid>

                    {/* Goals Card */}
                    <Grid item xs={6}>
                      <Paper sx={{ 
                        p: 2, 
                        height: '100%',
                        background: 'linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)',
                        color: 'white'
                      }}>
                        <Typography variant="h6" fontWeight="medium">Goals</Typography>
                        <Box sx={{ mt: 2 }}>
                          {studentData.goals.map(goal => (
                            <Box key={goal.id} sx={{ mt: 2 }}>
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                <Typography variant="subtitle2">{goal.title}</Typography>
                                <Typography variant="subtitle2" sx={{ opacity: 0.9 }}>
                                  {goal.current}/{goal.target}
                                </Typography>
                              </Box>
                              <Box sx={{ 
                                position: 'relative', 
                                height: '6px', 
                                bgcolor: 'rgba(255,255,255,0.2)', 
                                borderRadius: 1 
                              }}>
                                <Box
                                  sx={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    height: '100%',
                                    width: `${(goal.current / goal.target) * 100}%`,
                                    bgcolor: 'rgba(255,255,255,0.9)',
                                    borderRadius: 1,
                                    transition: 'width 0.5s ease-in-out'
                                  }}
                                />
                              </Box>
                              {goal.id === 1 && (
                                <Typography 
                                  variant="caption" 
                                  sx={{ 
                                    mt: 0.5, 
                                    display: 'block',
                                    opacity: 0.9
                                  }}
                                >
                                  Target GPA: 9.8
                                </Typography>
                              )}
                            </Box>
                          ))}
                        </Box>
                  </Paper>
                    </Grid>
                  </Grid>
                </Grid>

                {/* Course Performance Graph */}
                <Grid item xs={12} md={8}>
                  <Paper sx={{ p: 2, pb: 0 }}>
                    <Typography variant="h6" gutterBottom>Course Performance</Typography>
                    <Box sx={{ 
                      height: 400,
                      width: '100%',
                      overflow: 'hidden'
                    }}>
                      <Box
                        sx={{
                          display: { xs: 'none', md: 'block' },
                          width: '100%',
                          height: '100%'
                        }}
                      >
                        <BarChart
                          width={800}
                          height={350}
                          data={studentData.semesterData[selectedSemester]?.courses || []}
                          margin={{ top: 20, right: 30, left: 20, bottom: 50 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis 
                            dataKey="name" 
                            interval={0}
                            angle={-45}
                            textAnchor="end"
                            height={60}
                            tick={{ fontSize: 12 }}
                          />
                          <YAxis domain={[0, 100]} />
                          <Tooltip />
                          <Legend wrapperStyle={{ paddingBottom: 0 }} />
                          <Bar dataKey="score" fill="#3498db">
                            {(studentData.semesterData[selectedSemester]?.courses || []).map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.score >= 90 ? '#2ecc71' : '#3498db'} />
                            ))}
                          </Bar>
                        </BarChart>
                      </Box>
                      <Box
                        sx={{
                          display: { xs: 'block', md: 'none' },
                          width: '100%',
                          height: '100%'
                        }}
                      >
                        <BarChart
                          width={800}
                          height={350}
                          data={(studentData.semesterData[selectedSemester]?.courses || []).slice(0, 5)}
                          margin={{ top: 20, right: 30, left: 20, bottom: 50 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis 
                            dataKey="name" 
                            interval={0}
                            angle={-45}
                            textAnchor="end"
                            height={60}
                            tick={{ fontSize: 12 }}
                          />
                          <YAxis domain={[0, 100]} />
                          <Tooltip />
                          <Legend wrapperStyle={{ paddingBottom: 0 }} />
                          <Bar dataKey="score" fill="#3498db">
                            {(studentData.semesterData[selectedSemester]?.courses || []).slice(0, 5).map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.score >= 90 ? '#2ecc71' : '#3498db'} />
                            ))}
                          </Bar>
                        </BarChart>
                      </Box>
                    </Box>
                  </Paper>
                </Grid>

                {/* Calendar with Events */}
                <Grid item xs={12} md={4}>
                  <Paper sx={{ p: 2 }}>
                    <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <EventIcon />
                      Calendar & Events
                    </Typography>
                    <Box sx={{ 
                      '.react-calendar': { 
                        width: '100%',
                        border: 'none',
                        fontFamily: theme.typography.fontFamily,
                        backgroundColor: 'transparent',
                        color: theme.palette.text.primary
                      },
                      '.react-calendar__navigation': {
                        '& button': {
                          color: theme.palette.text.primary,
                          '&:enabled:hover': {
                            backgroundColor: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'
                          },
                          '&:disabled': {
                            backgroundColor: 'transparent'
                          }
                        }
                      },
                      '.react-calendar__tile': {
                        color: theme.palette.text.primary,
                        padding: '10px 6px',
                        position: 'relative',
                        '&:enabled:hover': {
                          backgroundColor: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'
                        },
                        '&:disabled': {
                          color: theme.palette.text.disabled
                        }
                      },
                      '.react-calendar__month-view__days__day--weekend': {
                        color: darkMode ? '#ff8a80' : '#d32f2f'
                      },
                      '.react-calendar__tile--now': {
                        backgroundColor: darkMode ? 'rgba(144, 202, 249, 0.2)' : theme.palette.primary.light,
                        color: darkMode ? '#fff' : theme.palette.primary.contrastText
                      },
                      '.tile--hasEvent': {
                        backgroundColor: darkMode ? 'rgba(46, 125, 50, 0.2)' : '#e8f5e9',
                        color: darkMode ? '#81c784' : '#2e7d32',
                        fontWeight: 'bold',
                        '&::after': {
                          content: '""',
                          position: 'absolute',
                          bottom: '2px',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          width: '4px',
                          height: '4px',
                          borderRadius: '50%',
                          backgroundColor: darkMode ? '#81c784' : '#2e7d32'
                        }
                      },
                      '.react-calendar__month-view__weekdays': {
                        color: theme.palette.text.secondary,
                        fontWeight: 'bold',
                        textTransform: 'uppercase',
                        fontSize: '0.75rem',
                        abbr: {
                          textDecoration: 'none'
                        }
                      }
                    }}>
                      <Calendar
                        value={selectedDate}
                        onChange={handleDateChange}
                        tileClassName={({ date }) => {
                          return hasEvents(date) ? 'tile--hasEvent' : null;
                        }}
                        locale="en-US"
                        minDetail="month"
                      />
                      <Box sx={{ 
                        mt: 2,
                        p: 2,
                        borderRadius: 1,
                        backgroundColor: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)'
                      }}>
                        <Typography variant="subtitle1" gutterBottom>
                          Events on {selectedDate.toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}:
                        </Typography>
                        <List dense>
                          {getEvents(selectedDate).map((event, index) => (
                            <ListItem key={index} sx={{
                              borderLeft: '3px solid',
                              borderLeftColor: 
                                event.type === 'exam' ? '#f44336' :
                                event.type === 'submission' ? '#2196f3' :
                                event.type === 'lab' ? '#ff9800' :
                                event.type === 'exhibition' ? '#9c27b0' :
                                event.type === 'holiday' ? '#4caf50' : '#757575',
                              pl: 2,
                              mb: 1,
                              backgroundColor: darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.01)',
                              borderRadius: '4px'
                            }}>
                              <ListItemText
                                primary={event.title}
                                secondary={event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                                sx={{
                                  '& .MuiListItemText-primary': {
                                    color: theme.palette.text.primary,
                                    fontWeight: 'medium'
                                  },
                                  '& .MuiListItemText-secondary': {
                                    color: theme.palette.text.secondary
                                  }
                                }}
                              />
                            </ListItem>
                          ))}
                          {getEvents(selectedDate).length === 0 && (
                            <ListItem>
                              <ListItemText
                                primary="No events scheduled"
                                sx={{
                                  '& .MuiListItemText-primary': {
                                    color: theme.palette.text.secondary,
                                    fontStyle: 'italic'
                                  }
                                }}
                              />
                            </ListItem>
                          )}
                        </List>
                      </Box>
                    </Box>
                  </Paper>
                </Grid>
              </Grid>
            )}

            {activeTab === 1 && renderProfile()}
            {activeTab === 2 && renderCourses()}
            {activeTab === 3 && renderAchievements()}
            {activeTab === 4 && renderComparison()}
            {activeTab === 5 && renderPerformance()}
            {activeTab === 6 && renderNotifications()}
            {activeTab === 7 && renderSettings()}
          </Box>
        </Container>

        {/* Update Dialog styles */}
        <Dialog
          open={showAttendanceModal}
          onClose={() => setShowAttendanceModal(false)}
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: {
              backgroundColor: theme.palette.background.paper,
              backgroundImage: 'none',
            }
          }}
        >
          <DialogTitle sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            borderBottom: 1,
            borderColor: 'divider',
            pb: 2
          }}>
            Class-wise Attendance
            <IconButton onClick={() => setShowAttendanceModal(false)}>
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent>
            <Box sx={{ mt: 2 }}>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Subject</TableCell>
                      <TableCell align="center">Classes Attended</TableCell>
                      <TableCell align="center">Total Classes</TableCell>
                      <TableCell align="center">Percentage</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {classAttendance.map((row) => (
                      <TableRow key={row.subject}>
                        <TableCell component="th" scope="row">
                          {row.subject}
                        </TableCell>
                        <TableCell align="center">{row.present}</TableCell>
                        <TableCell align="center">{row.total}</TableCell>
                        <TableCell align="center">
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box sx={{ flexGrow: 1, position: 'relative', height: '8px', bgcolor: 'rgba(0,0,0,0.1)', borderRadius: 1 }}>
                            <Box
                              sx={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                  height: '100%',
                                  width: `${row.percentage}%`,
                                  bgcolor: row.percentage >= 90 ? '#2ecc71' : row.percentage >= 85 ? '#f1c40f' : '#e74c3c',
                                  borderRadius: 1
                              }}
                            />
                          </Box>
                            <Typography variant="body2" sx={{ minWidth: '45px' }}>
                              {row.percentage.toFixed(1)}%
                          </Typography>
                        </Box>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
          </Box>
          </DialogContent>
        </Dialog>
      </Box>
      <ChatbotWidget />
    </ThemeProvider>
  );
};

export default StudentDashboard; 