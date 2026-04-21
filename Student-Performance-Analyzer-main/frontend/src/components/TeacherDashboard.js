import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Button,
  Tabs,
  Tab,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  ThemeProvider,
  createTheme,
  CssBaseline,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Switch,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Badge,
  Divider,
  Chip,
  Slider,
  Autocomplete,
  InputAdornment
} from '@mui/material';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  BarChart, Bar, PieChart, Pie, Cell,
  ScatterChart,
  Scatter,
  ResponsiveContainer
} from 'recharts';
import { DataGrid } from '@mui/x-data-grid';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AddIcon from '@mui/icons-material/Add';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import {
  Chat as ChatIcon,
  Notifications as NotificationsIcon,
  Settings as SettingsIcon,
  Compare as CompareIcon,
  Group as GroupIcon,
  Person as PersonIcon,
  Assessment as AssessmentIcon,
  Search as SearchIcon
} from '@mui/icons-material';
import styles from './TeacherDashboard.module.css';

const TeacherDashboard = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogType, setDialogType] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  
  const [teacherData, setTeacherData] = useState({
    name: '',
    students: [
      { id: 1, name: 'Madhav kumar', department: 'Computer Science', section: 'D', rollNo: 'D-24', gpa: 8.5 },
      { id: 2, name: 'Muddasir', department: 'Computer science ', section: 'D', rollNo: 'D-27', gpa: 8.5 },
      { id: 3, name: 'Divya p kumar', department: 'AIML', section: 'D', rollNo: 'D-14', gpa: 7.6 }
    ],
    departments: ['Computer Science', 'Electronics', 'Mechanical'],
    sections: ['A', 'B', 'C'],
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'Programming'],
    semesters: ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th'],
    activityTypes: {
      sports: ['Cricket', 'Football', 'Basketball', 'Athletics'],
      cocurricular: ['Debate', 'Quiz Club', 'Tech Club', 'Literary Club'],
      extracurricular: ['Volunteering', 'Arts', 'Music', 'Dance'],
      technical: ['Hackathons', 'Coding Competitions', 'Project Exhibitions']
    },
    announcements: [
      { id: 1, title: 'Exam Schedule', message: 'Final exams start next month' },
      { id: 2, title: 'Department Meeting', message: 'Meeting on Friday at 2 PM' }
    ]
  });

  // Form states
  const [formData, setFormData] = useState({
    student: '',
    section: '',
    rollNo: '',
    semester: '',
    subject: '',
    marks: '',
    attendance: '',
    activityType: '',
    activityName: '',
    achievement: '',
    date: '',
    description: '',
    studentName: '',
    studentDepartment: '',
    studentSection: '',
    studentRollNo: '',
    studentEmail: '',
    studentGPA: '',
    // Add new file upload states
    marksFile: null,
    marksFilePreview: '',
    supportingDocs: [],
    supportingDocsPreview: []
  });

  // Add new state for analytics
  const [analyticsData, setAnalyticsData] = useState({
    subjectPerformance: [
      { subject: 'Mathematics', average: 85, highest: 98, lowest: 65 },
      { subject: 'Physics', average: 78, highest: 95, lowest: 60 },
      { subject: 'Chemistry', average: 82, highest: 96, lowest: 68 },
      { subject: 'Programming', average: 88, highest: 100, lowest: 70 }
    ],
    semesterTrends: [
      { semester: '1st', gpa: 3.5, attendance: 90, activities: 5 },
      { semester: '2nd', gpa: 3.6, attendance: 88, activities: 7 },
      { semester: '3rd', gpa: 3.8, attendance: 92, activities: 6 },
      { semester: '4th', gpa: 3.7, attendance: 85, activities: 8 }
    ],
    skillCoverage: [
      { skill: 'Academics', value: 85 },
      { skill: 'Sports', value: 75 },
      { skill: 'Technical', value: 90 },
      { skill: 'Leadership', value: 80 },
      { skill: 'Communication', value: 85 }
    ],
    activityParticipation: [
      { name: 'Sports', value: 30, color: '#8884d8' },
      { name: 'Technical', value: 25, color: '#82ca9d' },
      { name: 'Cultural', value: 20, color: '#ffc658' },
      { name: 'Academic', value: 15, color: '#ff8042' },
      { name: 'Others', value: 10, color: '#0088fe' }
    ],
    attendanceHeatmap: [
      { day: 'Mon', '9AM': 90, '10AM': 85, '11AM': 88, '12PM': 92 },
      { day: 'Tue', '9AM': 88, '10AM': 90, '11AM': 85, '12PM': 87 },
      { day: 'Wed', '9AM': 92, '10AM': 88, '11AM': 90, '12PM': 85 },
      { day: 'Thu', '9AM': 85, '10AM': 92, '11AM': 87, '12PM': 90 },
      { day: 'Fri', '9AM': 87, '10AM': 85, '11AM': 92, '12PM': 88 }
    ]
  });

  // Add filter state for analytics
  const [analyticsFilters, setAnalyticsFilters] = useState({
    department: 'All',
    semester: 'All',
    section: 'All'
  });

  // Add new states for comparative analysis
  const [compareData, setCompareData] = useState({
    selectedStudents: [],
    selectedClasses: [],
    correlationData: [
      { sports: 85, gpa: 3.8 },
      { sports: 75, gpa: 3.5 },
      { sports: 90, gpa: 3.9 },
      { sports: 65, gpa: 3.2 }
    ]
  });

  // Add states for communication
  const [chatData, setChatData] = useState({
    messages: [
      { id: 1, sender: 'John Doe', content: 'Question about the assignment', time: '10:30 AM', unread: true },
      { id: 2, sender: 'Group A', content: 'Project discussion', time: '11:45 AM', unread: false }
    ],
    selectedChat: null,
    newMessage: ''
  });

  // Add states for notifications
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'quiz', message: 'New quiz added for Mathematics', time: '1 hour ago', read: false },
    { id: 2, type: 'result', message: 'Physics results updated', time: '2 hours ago', read: false }
  ]);

  // Add states for settings
  const [settings, setSettings] = useState({
    gradingWeights: {
      academics: 50,
      sports: 20,
      cocurricular: 15,
      extracurricular: 15
    },
    templates: [
      { id: 1, name: 'Standard Assessment', weights: { academics: 60, others: 40 } },
      { id: 2, name: 'Sports Focus', weights: { sports: 40, academics: 40, others: 20 } }
    ],
    notifications: {
      emailAlerts: true,
      resultUpdates: true,
      studentQueries: true
    }
  });

  // Theme configuration
  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      background: {
        default: darkMode ? '#121212' : '#f5f5f5',
        paper: darkMode ? '#1e1e1e' : '#ffffff'
      },
      primary: {
        main: darkMode ? '#90caf9' : '#1976d2',
        light: darkMode ? 'rgba(144, 202, 249, 0.16)' : 'rgba(25, 118, 210, 0.08)',
        dark: darkMode ? '#42a5f5' : '#1565c0'
      },
      text: {
        primary: darkMode ? '#ffffff' : 'rgba(0, 0, 0, 0.87)',
        secondary: darkMode ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.6)'
      }
    },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            transition: 'background-color 0.3s ease-in-out'
          }
        }
      },
      MuiCard: {
        styleOverrides: {
          root: {
            transition: 'background-color 0.3s ease-in-out'
          }
        }
      }
    }
  });

  // Add sorting state
  const [sortModel, setSortModel] = useState([
    {
      field: 'id',
      sort: 'asc',
    },
  ]);

  // Add sorting handler
  const handleSortModelChange = (newSortModel) => {
    setSortModel(newSortModel);
    
    // Sort the data based on the sort model
    const sortedStudents = [...teacherData.students].sort((a, b) => {
      const { field, sort } = newSortModel[0] || { field: 'id', sort: 'asc' };
      
      if (a[field] < b[field]) {
        return sort === 'asc' ? -1 : 1;
      }
      if (a[field] > b[field]) {
        return sort === 'asc' ? 1 : -1;
      }
      return 0;
    });

    setTeacherData(prev => ({
      ...prev,
      students: sortedStudents
    }));
  };

  // Event handlers
  const handleOpenDialog = (type, student = null) => {
    setDialogType(type);
    setSelectedStudent(student);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setDialogType('');
    setSelectedStudent(null);
    setFormData({
      student: '',
      section: '',
      rollNo: '',
      semester: '',
      subject: '',
      marks: '',
      attendance: '',
      activityType: '',
      activityName: '',
      achievement: '',
      date: '',
      description: '',
      studentName: '',
      studentDepartment: '',
      studentSection: '',
      studentRollNo: '',
      studentEmail: '',
      studentGPA: '',
      // Add new file upload states
      marksFile: null,
      marksFilePreview: '',
      supportingDocs: [],
      supportingDocsPreview: []
    });
  };

  const handleViewStudent = (student) => {
    console.log('Viewing student:', student);
    // Add view logic here
  };

  const handleEditStudent = (student) => {
    setSelectedStudent(student);
    setFormData({
      ...formData,
      studentName: student.name,
      studentDepartment: student.department,
      studentSection: student.section,
      studentRollNo: student.rollNo,
      studentEmail: student.email || '',
      studentGPA: student.gpa
    });
    handleOpenDialog('editStudent');
  };

  const handleDeleteStudent = (studentId) => {
    setTeacherData(prev => ({
      ...prev,
      students: prev.students.filter(student => student.id !== studentId)
    }));
  };

  const handleAddStudent = () => {
    const newStudent = {
      id: teacherData.students.length + 1,
      name: formData.studentName,
      department: formData.studentDepartment,
      section: formData.studentSection,
      rollNo: formData.studentRollNo,
      email: formData.studentEmail,
      gpa: parseFloat(formData.studentGPA) || 0
    };

    setTeacherData(prev => ({
      ...prev,
      students: [...prev.students, newStudent]
    }));

    // Reset student form fields
    setFormData(prev => ({
      ...prev,
      studentName: '',
      studentDepartment: '',
      studentSection: '',
      studentRollNo: '',
      studentEmail: '',
      studentGPA: ''
    }));

    handleCloseDialog();
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    switch (dialogType) {
      case 'addStudent':
        handleAddStudent();
        break;
      case 'editStudent':
        const updatedStudents = teacherData.students.map(student =>
          student.id === selectedStudent.id
            ? {
                ...student,
                name: formData.studentName,
                department: formData.studentDepartment,
                section: formData.studentSection,
                rollNo: formData.studentRollNo,
                email: formData.studentEmail,
                gpa: parseFloat(formData.studentGPA) || student.gpa
              }
            : student
        );
        setTeacherData(prev => ({ ...prev, students: updatedStudents }));
        handleCloseDialog();
        break;
      case 'academic':
        // Handle academic form submission
        console.log('Academic form submitted:', formData);
        handleCloseDialog();
        break;
      case 'activity':
        // Handle activity form submission
        console.log('Activity form submitted:', formData);
        handleCloseDialog();
        break;
      default:
        console.log('Form submission not handled');
    }
  };

  // Add file upload handlers
  const handleFileUpload = (event, type) => {
    const files = Array.from(event.target.files);
    
    if (type === 'marks') {
      const file = files[0];
      if (file) {
        setFormData(prev => ({
          ...prev,
          marksFile: file,
          marksFilePreview: URL.createObjectURL(file)
        }));
      }
    } else if (type === 'supporting') {
      const newFiles = files.map(file => ({
        file,
        preview: URL.createObjectURL(file)
      }));
      
      setFormData(prev => ({
        ...prev,
        supportingDocs: [...prev.supportingDocs, ...files],
        supportingDocsPreview: [...prev.supportingDocsPreview, ...newFiles]
      }));
    }
  };

  const handleRemoveFile = (index, type) => {
    if (type === 'marks') {
      setFormData(prev => ({
        ...prev,
        marksFile: null,
        marksFilePreview: ''
      }));
    } else if (type === 'supporting') {
      setFormData(prev => ({
        ...prev,
        supportingDocs: prev.supportingDocs.filter((_, i) => i !== index),
        supportingDocsPreview: prev.supportingDocsPreview.filter((_, i) => i !== index)
      }));
    }
  };

  // Clean up object URLs when component unmounts
  useEffect(() => {
    return () => {
      if (formData.marksFilePreview) {
        URL.revokeObjectURL(formData.marksFilePreview);
      }
      formData.supportingDocsPreview.forEach(doc => {
        URL.revokeObjectURL(doc.preview);
      });
    };
  }, [formData.marksFilePreview, formData.supportingDocsPreview]);

  // Component configurations
  const studentColumns = [
    { 
      field: 'id', 
      headerName: 'ID', 
      width: 70,
      sortable: true,
      type: 'number'
    },
    { 
      field: 'name', 
      headerName: 'Name', 
      width: 130,
      sortable: true,
      flex: 1 
    },
    { 
      field: 'department', 
      headerName: 'Department', 
      width: 130,
      sortable: true,
      flex: 1 
    },
    { 
      field: 'section', 
      headerName: 'Section', 
      width: 90,
      sortable: true 
    },
    { 
      field: 'rollNo', 
      headerName: 'Roll No', 
      width: 100,
      sortable: true 
    },
    {
      field: 'gpa',
      headerName: 'GPA',
      width: 90,
      sortable: true,
      type: 'number',
      valueFormatter: (params) => {
        if (params.value == null) return '';
        return params.value.toFixed(2);
      }
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 200,
      sortable: false,
      renderCell: (params) => (
        <Box>
          <Button size="small" onClick={() => handleViewStudent(params.row)}>
            View
          </Button>
          <Button size="small" color="primary" onClick={() => handleEditStudent(params.row)}>
            Edit
          </Button>
          <Button size="small" color="error" onClick={() => handleDeleteStudent(params.row.id)}>
            Delete
          </Button>
        </Box>
      ),
    },
  ];

  // Sub-components
  const TabPanel = ({ children, value, index }) => (
    <div hidden={value !== index}>
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );

  const StudentFormContent = () => (
    <Box component="form" onSubmit={(e) => e.preventDefault()} sx={{ mt: 2 }}>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Student Name"
            value={formData.studentName}
            onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
            required
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <FormControl fullWidth required>
            <InputLabel>Department</InputLabel>
            <Select
              value={formData.studentDepartment}
              onChange={(e) => setFormData({ ...formData, studentDepartment: e.target.value })}
            >
              {teacherData.departments.map(dept => (
                <MenuItem key={dept} value={dept}>{dept}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} md={6}>
          <FormControl fullWidth required>
            <InputLabel>Section</InputLabel>
            <Select
              value={formData.studentSection}
              onChange={(e) => setFormData({ ...formData, studentSection: e.target.value })}
            >
              {teacherData.sections.map(section => (
                <MenuItem key={section} value={section}>Section {section}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Roll Number"
            value={formData.studentRollNo}
            onChange={(e) => setFormData({ ...formData, studentRollNo: e.target.value })}
            required
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Email"
            type="email"
            value={formData.studentEmail}
            onChange={(e) => setFormData({ ...formData, studentEmail: e.target.value })}
            required
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Initial GPA"
            type="number"
            inputProps={{ min: 0, max: 4, step: 0.01 }}
            value={formData.studentGPA}
            onChange={(e) => setFormData({ ...formData, studentGPA: e.target.value })}
            required
          />
        </Grid>
      </Grid>
    </Box>
  );

  const DialogFormContent = () => {
    switch (dialogType) {
      case 'addStudent':
      case 'editStudent':
        return <StudentFormContent />;
      case 'academic':
        return (
          <Box component="form" onSubmit={handleFormSubmit} sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Section</InputLabel>
                  <Select
                    value={formData.section}
                    onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                  >
                    {teacherData.sections.map(section => (
                      <MenuItem key={section} value={section}>Section {section}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Roll Number"
                  value={formData.rollNo}
                  onChange={(e) => setFormData({ ...formData, rollNo: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Semester</InputLabel>
                  <Select
                    value={formData.semester}
                    onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                  >
                    {teacherData.semesters.map(semester => (
                      <MenuItem key={semester} value={semester}>{semester} Semester</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Subject</InputLabel>
                  <Select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  >
                    {teacherData.subjects.map(subject => (
                      <MenuItem key={subject} value={subject}>{subject}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Marks"
                  type="number"
                  value={formData.marks}
                  onChange={(e) => setFormData({ ...formData, marks: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Attendance (%)"
                  type="number"
                  value={formData.attendance}
                  onChange={(e) => setFormData({ ...formData, attendance: e.target.value })}
                />
              </Grid>

              {/* Add file upload section */}
              <Grid item xs={12}>
                <Typography variant="subtitle1" gutterBottom>Upload Documents</Typography>
                <Grid container spacing={2}>
                  {/* Marks Sheet Upload */}
                  <Grid item xs={12} md={6}>
                    <Paper
                      variant="outlined"
                      sx={{
                        p: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        cursor: 'pointer',
                        '&:hover': {
                          bgcolor: 'action.hover'
                        }
                      }}
                      onClick={() => document.getElementById('marks-file-input').click()}
                    >
                      <input
                        type="file"
                        id="marks-file-input"
                        accept=".pdf,.doc,.docx,.xls,.xlsx,.csv"
                        style={{ display: 'none' }}
                        onChange={(e) => handleFileUpload(e, 'marks')}
                      />
                      <CloudUploadIcon sx={{ fontSize: 40, mb: 1 }} />
                      <Typography variant="subtitle2" align="center">
                        {formData.marksFile ? formData.marksFile.name : 'Upload Marks Sheet'}
                      </Typography>
                      {formData.marksFile && (
                        <Box sx={{ mt: 1, display: 'flex', gap: 1 }}>
                          <Chip
                            label={formData.marksFile.name}
                            onDelete={() => handleRemoveFile(0, 'marks')}
                            color="primary"
                          />
                        </Box>
                      )}
                    </Paper>
                  </Grid>

                  {/* Supporting Documents Upload */}
                  <Grid item xs={12} md={6}>
                    <Paper
                      variant="outlined"
                      sx={{
                        p: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        cursor: 'pointer',
                        '&:hover': {
                          bgcolor: 'action.hover'
                        }
                      }}
                      onClick={() => document.getElementById('supporting-docs-input').click()}
                    >
                      <input
                        type="file"
                        id="supporting-docs-input"
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                        multiple
                        style={{ display: 'none' }}
                        onChange={(e) => handleFileUpload(e, 'supporting')}
                      />
                      <CloudUploadIcon sx={{ fontSize: 40, mb: 1 }} />
                      <Typography variant="subtitle2" align="center">
                        Upload Supporting Documents
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        (Multiple files allowed)
                      </Typography>
                    </Paper>
                    {formData.supportingDocs.length > 0 && (
                      <Box sx={{ mt: 2 }}>
                        <Typography variant="subtitle2" gutterBottom>
                          Uploaded Documents:
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                          {formData.supportingDocs.map((file, index) => (
                            <Chip
                              key={index}
                              label={file.name}
                              onDelete={() => handleRemoveFile(index, 'supporting')}
                              color="primary"
                              variant="outlined"
                            />
                          ))}
                        </Box>
                      </Box>
                    )}
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Box>
        );
      case 'activity':
        return (
          <Box component="form" onSubmit={handleFormSubmit} sx={{ mt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Section</InputLabel>
                  <Select
                    value={formData.section}
                    onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                  >
                    {teacherData.sections.map(section => (
                      <MenuItem key={section} value={section}>Section {section}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Roll Number"
                  value={formData.rollNo}
                  onChange={(e) => setFormData({ ...formData, rollNo: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Activity Type</InputLabel>
                  <Select
                    value={formData.activityType}
                    onChange={(e) => setFormData({ ...formData, activityType: e.target.value })}
                  >
                    {Object.keys(teacherData.activityTypes).map(type => (
                      <MenuItem key={type} value={type}>
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Activity Name</InputLabel>
                  <Select
                    value={formData.activityName}
                    onChange={(e) => setFormData({ ...formData, activityName: e.target.value })}
                    disabled={!formData.activityType}
                  >
                    {formData.activityType && teacherData.activityTypes[formData.activityType].map(activity => (
                      <MenuItem key={activity} value={activity}>{activity}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Achievement/Position"
                  value={formData.achievement}
                  onChange={(e) => setFormData({ ...formData, achievement: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  type="date"
                  label="Date"
                  InputLabelProps={{ shrink: true }}
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </Grid>

              {/* Add file upload section for activity */}
              <Grid item xs={12}>
                <Typography variant="subtitle1" gutterBottom>Upload Activity Documents</Typography>
                <Grid container spacing={2}>
                  {/* Certificate/Achievement Upload */}
                  <Grid item xs={12} md={6}>
                    <Paper
                      variant="outlined"
                      sx={{
                        p: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        cursor: 'pointer',
                        '&:hover': {
                          bgcolor: 'action.hover'
                        }
                      }}
                      onClick={() => document.getElementById('certificate-file-input').click()}
                    >
                      <input
                        type="file"
                        id="certificate-file-input"
                        accept=".pdf,.jpg,.jpeg,.png"
                        style={{ display: 'none' }}
                        onChange={(e) => handleFileUpload(e, 'marks')}
                      />
                      <CloudUploadIcon sx={{ fontSize: 40, mb: 1 }} />
                      <Typography variant="subtitle2" align="center">
                        Upload Certificate/Achievement
                      </Typography>
                      {formData.marksFile && (
                        <Box sx={{ mt: 1, display: 'flex', gap: 1 }}>
                          <Chip
                            label={formData.marksFile.name}
                            onDelete={() => handleRemoveFile(0, 'marks')}
                            color="primary"
                          />
                        </Box>
                      )}
                    </Paper>
                  </Grid>

                  {/* Supporting Documents Upload */}
                  <Grid item xs={12} md={6}>
                    <Paper
                      variant="outlined"
                      sx={{
                        p: 2,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        cursor: 'pointer',
                        '&:hover': {
                          bgcolor: 'action.hover'
                        }
                      }}
                      onClick={() => document.getElementById('activity-docs-input').click()}
                    >
                      <input
                        type="file"
                        id="activity-docs-input"
                        accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                        multiple
                        style={{ display: 'none' }}
                        onChange={(e) => handleFileUpload(e, 'supporting')}
                      />
                      <CloudUploadIcon sx={{ fontSize: 40, mb: 1 }} />
                      <Typography variant="subtitle2" align="center">
                        Upload Additional Documents
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        (Photos, reports, etc.)
                      </Typography>
                    </Paper>
                    {formData.supportingDocs.length > 0 && (
                      <Box sx={{ mt: 2 }}>
                        <Typography variant="subtitle2" gutterBottom>
                          Uploaded Documents:
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                          {formData.supportingDocs.map((file, index) => (
                            <Chip
                              key={index}
                              label={file.name}
                              onDelete={() => handleRemoveFile(index, 'supporting')}
                              color="primary"
                              variant="outlined"
                            />
                          ))}
                        </Box>
                      </Box>
                    )}
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Box>
        );
      default:
        return null;
    }
  };

  // Tab renderers
  const renderStudentsTab = () => (
    <Paper sx={{ width: '100%', mb: 2 }}>
      <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2 }}>
        <Button 
          variant="contained" 
          color="primary" 
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog('addStudent')}
        >
          Add New Student
        </Button>
        <Button
          variant="outlined"
          startIcon={<CloudUploadIcon />}
          onClick={() => handleOpenDialog('bulkUpload')}
        >
          Bulk Upload
        </Button>
      </Box>
      <DataGrid
        rows={teacherData.students}
        columns={studentColumns}
        pageSize={10}
        rowsPerPageOptions={[5, 10, 25]}
        checkboxSelection
        disableSelectionOnClick
        autoHeight
        sortingMode="client"
        sortModel={sortModel}
        onSortModelChange={handleSortModelChange}
        density="comfortable"
        initialState={{
          sorting: {
            sortModel: [{ field: 'id', sort: 'asc' }],
          },
        }}
        sx={{
          '& .MuiDataGrid-columnHeaders': {
            backgroundColor: theme.palette.primary.main,
            color: theme.palette.primary.contrastText,
            '& .MuiDataGrid-columnHeaderTitle': {
              fontWeight: 'bold'
            }
          },
          '& .MuiDataGrid-cell': {
            color: 'text.primary',
            '&:hover': {
              color: 'primary.main',
            }
          },
          '& .MuiDataGrid-row': {
            '&:hover': {
              backgroundColor: theme.palette.action.hover
            }
          },
          '& .MuiDataGrid-footer': {
            color: 'text.primary'
          }
        }}
      />
    </Paper>
  );

  // Update tabs array with icons
  const tabs = [
    { label: 'Dashboard', icon: <AssessmentIcon /> },
    { label: 'Students', icon: <GroupIcon /> },
    { label: 'Performance Analytics', icon: <AssessmentIcon /> },
    { label: 'Comparative Analysis', icon: <CompareIcon /> },
    { label: 'Communication', icon: <ChatIcon /> },
    { label: 'Data Entry', icon: <AddIcon /> },
    { label: 'Notifications', icon: <NotificationsIcon /> },
    { label: 'Settings', icon: <SettingsIcon /> }
  ];

  useEffect(() => {
    // Get teacher data from API
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    setTeacherData(prev => ({ ...prev, name: userData.name || 'Teacher' }));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userType');
    localStorage.removeItem('userData');
    window.location.href = '/';
  };

  // Performance analytics renderer
  const renderPerformanceAnalytics = () => (
    <Grid container spacing={3}>
      {/* Filters */}
      <Grid item xs={12}>
        <Paper sx={{ p: 2, mb: 3 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Department</InputLabel>
                <Select
                  value={analyticsFilters.department}
                  onChange={(e) => setAnalyticsFilters({ ...analyticsFilters, department: e.target.value })}
                >
                  <MenuItem value="All">All Departments</MenuItem>
                  {teacherData.departments.map(dept => (
                    <MenuItem key={dept} value={dept}>{dept}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Semester</InputLabel>
                <Select
                  value={analyticsFilters.semester}
                  onChange={(e) => setAnalyticsFilters({ ...analyticsFilters, semester: e.target.value })}
                >
                  <MenuItem value="All">All Semesters</MenuItem>
                  {teacherData.semesters.map(sem => (
                    <MenuItem key={sem} value={sem}>{sem}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Section</InputLabel>
                <Select
                  value={analyticsFilters.section}
                  onChange={(e) => setAnalyticsFilters({ ...analyticsFilters, section: e.target.value })}
                >
                  <MenuItem value="All">All Sections</MenuItem>
                  {teacherData.sections.map(section => (
                    <MenuItem key={section} value={section}>Section {section}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Paper>
      </Grid>

      {/* Subject Performance Bar Chart */}
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>Subject-wise Performance</Typography>
          <div className={styles.chartContainer}>
            <BarChart
              width={500}
              height={300}
              data={analyticsData.subjectPerformance}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="subject" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="average" fill="#8884d8" name="Average" />
              <Bar dataKey="highest" fill="#82ca9d" name="Highest" />
              <Bar dataKey="lowest" fill="#ffc658" name="Lowest" />
            </BarChart>
          </div>
        </Paper>
      </Grid>

      {/* Semester Trends Line Chart */}
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>Semester Trends</Typography>
          <div className={styles.chartContainer}>
            <LineChart
              width={500}
              height={300}
              data={analyticsData.semesterTrends}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="semester" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="gpa" stroke="#8884d8" name="GPA" />
              <Line yAxisId="right" type="monotone" dataKey="attendance" stroke="#82ca9d" name="Attendance %" />
              <Line yAxisId="left" type="monotone" dataKey="activities" stroke="#ffc658" name="Activities" />
            </LineChart>
        </div>
        </Paper>
      </Grid>

      {/* Skill Coverage Radar Chart */}
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>Skill Coverage</Typography>
          <div className={styles.chartContainer}>
            <RadarChart
              width={500}
              height={300}
              data={analyticsData.skillCoverage}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <PolarGrid />
              <PolarAngleAxis dataKey="skill" />
              <PolarRadiusAxis angle={30} domain={[0, 100]} />
              <Radar name="Skills" dataKey="value" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
              <Legend />
            </RadarChart>
              </div>
        </Paper>
      </Grid>

      {/* Activity Participation Pie Chart */}
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>Activity Participation</Typography>
          <div className={styles.chartContainer}>
            <PieChart width={500} height={300}>
              <Pie
                data={analyticsData.activityParticipation}
                cx={250}
                cy={150}
                innerRadius={60}
                outerRadius={100}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
                label
              >
                {analyticsData.activityParticipation.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </div>
        </Paper>
      </Grid>

      {/* Attendance Heatmap */}
      <Grid item xs={12}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>Attendance Heatmap</Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Time/Day</TableCell>
                  {Object.keys(analyticsData.attendanceHeatmap[0]).slice(1).map(time => (
                    <TableCell key={time}>{time}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {analyticsData.attendanceHeatmap.map((row) => (
                  <TableRow key={row.day}>
                    <TableCell>{row.day}</TableCell>
                    {Object.entries(row).slice(1).map(([time, value]) => (
                      <TableCell 
                        key={time}
                        sx={{
                          bgcolor: `rgba(33, 150, 243, ${value / 100})`,
                          color: value > 75 ? 'white' : 'inherit'
                        }}
                      >
                        {value}%
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Grid>
    </Grid>
  );

  // Add comparative analysis renderer
  const renderComparativeAnalysis = () => (
    <Grid container spacing={3}>
      {/* Student Comparison Section */}
      <Grid item xs={12}>
        <Paper sx={{ p: 2, mb: 3 }}>
          <Typography variant="h6" gutterBottom>Student Comparison</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Autocomplete
                multiple
                options={teacherData.students}
                getOptionLabel={(option) => option.name}
                value={compareData.selectedStudents}
                onChange={(event, newValue) => setCompareData({ ...compareData, selectedStudents: newValue })}
                renderInput={(params) => (
                  <TextField {...params} label="Select Students to Compare" />
                )}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Compare By</InputLabel>
                <Select value="academics">
                  <MenuItem value="academics">Academic Performance</MenuItem>
                  <MenuItem value="attendance">Attendance</MenuItem>
                  <MenuItem value="activities">Activities</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          {/* Comparison Chart */}
          <Box sx={{ mt: 3, height: 400 }}>
            <ResponsiveContainer>
              <BarChart data={compareData.selectedStudents}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="gpa" fill="#8884d8" name="GPA" />
                <Bar dataKey="attendance" fill="#82ca9d" name="Attendance %" />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        </Paper>
      </Grid>

      {/* Class Comparison */}
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>Class Comparison</Typography>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Select Classes</InputLabel>
            <Select multiple value={compareData.selectedClasses}>
              {teacherData.sections.map(section => (
                <MenuItem key={section} value={section}>Section {section}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <Box sx={{ height: 300 }}>
            <ResponsiveContainer>
              <LineChart data={analyticsData.semesterTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="semester" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="gpa" stroke="#8884d8" name="Class A" />
                <Line type="monotone" dataKey="activities" stroke="#82ca9d" name="Class B" />
              </LineChart>
            </ResponsiveContainer>
          </Box>
        </Paper>
      </Grid>

      {/* Correlation Analysis */}
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>Correlation Analysis</Typography>
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Select Parameters</InputLabel>
            <Select value="sports-gpa">
              <MenuItem value="sports-gpa">Sports vs GPA</MenuItem>
              <MenuItem value="attendance-gpa">Attendance vs GPA</MenuItem>
              <MenuItem value="activities-gpa">Activities vs GPA</MenuItem>
            </Select>
          </FormControl>
          <Box sx={{ height: 300 }}>
            <ResponsiveContainer>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="sports" name="Sports Performance" />
                <YAxis dataKey="gpa" name="GPA" />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <Scatter name="Students" data={compareData.correlationData} fill="#8884d8" />
              </ScatterChart>
            </ResponsiveContainer>
          </Box>
        </Paper>
      </Grid>
    </Grid>
  );

  // Add communication tools renderer
  const renderCommunication = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} md={4}>
        <Paper sx={{ p: 2, height: '80vh' }}>
          <Typography variant="h6" gutterBottom>Chats</Typography>
          <List>
            {chatData.messages.map((chat) => (
              <ListItem 
                key={chat.id} 
                button 
                selected={chatData.selectedChat === chat.id}
                onClick={() => setChatData({ ...chatData, selectedChat: chat.id })}
              >
                <ListItemAvatar>
                  <Avatar>{chat.sender[0]}</Avatar>
                </ListItemAvatar>
                <ListItemText 
                  primary={chat.sender}
                  secondary={chat.content}
                />
                {chat.unread && (
                  <Badge color="primary" variant="dot" />
                )}
              </ListItem>
            ))}
          </List>
        </Paper>
      </Grid>

      <Grid item xs={12} md={8}>
        <Paper sx={{ p: 2, height: '80vh', display: 'flex', flexDirection: 'column' }}>
          <Typography variant="h6" gutterBottom>Messages</Typography>
          <Box sx={{ flexGrow: 1, overflowY: 'auto', mb: 2 }}>
            {/* Message history would go here */}
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Type a message..."
              value={chatData.newMessage}
              onChange={(e) => setChatData({ ...chatData, newMessage: e.target.value })}
            />
            <Button variant="contained">Send</Button>
          </Box>
        </Paper>
      </Grid>
    </Grid>
  );

  // Add notifications renderer
  const renderNotifications = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>Notifications</Typography>
          <List>
            {notifications.map((notification) => (
              <ListItem key={notification.id}>
                <ListItemAvatar>
                  <Avatar>
                    <NotificationsIcon />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={notification.message}
                  secondary={notification.time}
                />
                {!notification.read && (
                  <Chip label="New" color="primary" size="small" />
                )}
              </ListItem>
            ))}
          </List>
        </Paper>
      </Grid>
    </Grid>
  );

  // Add settings renderer
  const renderSettings = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>Grading Weights</Typography>
          <Box sx={{ mb: 3 }}>
            <Typography gutterBottom>Academics</Typography>
            <Slider
              value={settings.gradingWeights.academics}
              onChange={(e, value) => 
                setSettings({
                  ...settings,
                  gradingWeights: { ...settings.gradingWeights, academics: value }
                })
              }
              valueLabelDisplay="auto"
            />
            <Typography gutterBottom>Sports</Typography>
            <Slider
              value={settings.gradingWeights.sports}
              onChange={(e, value) =>
                setSettings({
                  ...settings,
                  gradingWeights: { ...settings.gradingWeights, sports: value }
                })
              }
              valueLabelDisplay="auto"
            />
            {/* Add more sliders for other categories */}
          </Box>
        </Paper>
      </Grid>

      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>Performance Templates</Typography>
          <List>
            {settings.templates.map((template) => (
              <ListItem key={template.id}>
                <ListItemText
                  primary={template.name}
                  secondary={`Academics: ${template.weights.academics}%, Others: ${template.weights.others}%`}
                />
                <Button size="small" color="primary">Edit</Button>
                <Button size="small" color="error">Delete</Button>
              </ListItem>
            ))}
            <ListItem>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<AddIcon />}
              >
                Create New Template
              </Button>
            </ListItem>
          </List>
        </Paper>
      </Grid>

      <Grid item xs={12}>
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>Notification Preferences</Typography>
          <List>
            <ListItem>
              <ListItemText primary="Email Alerts" />
              <Switch
                checked={settings.notifications.emailAlerts}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    notifications: {
                      ...settings.notifications,
                      emailAlerts: e.target.checked
                    }
                  })
                }
              />
            </ListItem>
            <ListItem>
              <ListItemText primary="Result Updates" />
              <Switch
                checked={settings.notifications.resultUpdates}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    notifications: {
                      ...settings.notifications,
                      resultUpdates: e.target.checked
                    }
                  })
                }
              />
            </ListItem>
            <ListItem>
              <ListItemText primary="Student Queries" />
              <Switch
                checked={settings.notifications.studentQueries}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    notifications: {
                      ...settings.notifications,
                      studentQueries: e.target.checked
                    }
                  })
                }
              />
            </ListItem>
          </List>
        </Paper>
      </Grid>
    </Grid>
  );

  // Add new state for search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudentDetails, setSelectedStudentDetails] = useState({
    name: 'Madhav Kumar',
    usn: '1CR24CI024',
    section: 'D',
    semester: '2nd',
    collegeEmail: 'madhav.cseaiml24@cmrit.ac.in',
    personalEmail: 'madhav.kumar102004@gmail.com',
    phone: '+91 9876543210',
    photo: '/images/IMG1.jpg',
    lastSemester: {
      gpa: 8.7,
      subjects: [
        { name: 'Mathematics', marks: 92 },
        { name: 'Physics', marks: 88 },
        { name: 'English', marks: 85 },
        { name: 'Electronics', marks: 90 },
        { name: 'POP', marks: 89 },
        { name: 'IOT', marks: 78 },
        { name: 'IDT', marks: 76 },
        { name: 'Kannada', marks: 90 },
      ],
      attendance: 92
    },
    activities: [
      { type: 'Hackathon', name: 'Code for Good', date: '2024-02-15', position: 'Winner' },
      { type: 'Sports', name: 'Inter-College Cricket', date: '2024-01-20', position: 'Runner-up' },
      { type: 'Technical', name: 'IEEE Paper Presentation', date: '2024-03-01', achievement: 'Best Paper' }
    ]
  });

  // Add new state for section filter
  const [selectedSection, setSelectedSection] = useState('all');

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box className={`${styles.dashboardContainer} ${darkMode ? styles.darkMode : ''}`}>
        <Container maxWidth="lg">
          <Box className={styles.header} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <img 
                src="/images/daj.jpg" 
                alt="Teacher Dashboard"
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2px solid',
                  borderColor: theme.palette.primary.main
                }}
              />
              <Typography variant="h4">Welcome, Dhananjay!</Typography>
            </Box>
            <Box>
              <Button 
                variant="outlined" 
                onClick={() => setDarkMode(!darkMode)} 
                className={styles.actionButton}
                sx={{ mr: 1 }}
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
            '& .MuiTabs-root': {
              borderBottom: 1,
              borderColor: 'divider',
            }
          }}>
            <Tabs 
              value={activeTab} 
              onChange={(e, newValue) => setActiveTab(newValue)}
              variant="scrollable"
              scrollButtons="auto"
              allowScrollButtonsMobile
              sx={{
                '& .MuiTab-root': {
                  minHeight: 64,
                  textTransform: 'none',
                  fontSize: '0.9rem',
                  fontWeight: 'medium',
                  transition: 'all 0.2s',
                  '&:hover': {
                    backgroundColor: theme.palette.action.hover,
                  },
                },
                '& .Mui-selected': {
                  color: theme.palette.primary.main,
                  fontWeight: 'bold',
                },
                '& .MuiTabs-indicator': {
                  height: 3,
                },
                '& .MuiTabScrollButton-root': {
                  '&.Mui-disabled': {
                    opacity: 0.3,
                  },
                },
              }}
            >
              {tabs.map((tab, index) => (
                <Tab 
                  key={tab.label}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      {tab.icon}
                      <span>{tab.label}</span>
                    </Box>
                  }
                  sx={{
                    '&.Mui-selected': {
                      '& .MuiSvgIcon-root': {
                        color: theme.palette.primary.main,
                      },
                    },
                  }}
                />
              ))}
            </Tabs>
          </Paper>

          <TabPanel value={activeTab} index={0}>
            <Grid container spacing={3}>
              {/* Search Bar */}
              <Grid item xs={12}>
                <Paper sx={{ p: 2, mb: 2, maxWidth: '1400px', margin: '0 auto' }}>
                  <TextField
                    fullWidth
                    variant="outlined"
                    placeholder="Search by name or USN"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon />
                        </InputAdornment>
                      )
                    }}
                  />
                </Paper>
              </Grid>

              {/* Main Content */}
              <Grid item xs={12}>
                <Paper sx={{ p: 4, maxWidth: '1400px', margin: '0 auto' }}>
                  {/* Photo and Basic Info Section */}
                  <Grid container spacing={4}>
                    {/* Left Column - Photo */}
                    <Grid item xs={12} md={4}>
                      <Box sx={{ 
                        display: 'flex', 
                        flexDirection: 'column', 
                        alignItems: 'center',
                        gap: 2 
                      }}>
                        <img
                          src={selectedStudentDetails.photo}
                          alt="Student"
                          style={{
                            width: '250px',
                            height: '250px',
                            objectFit: 'cover',
                            borderRadius: '10px',
                            boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
                          }}
                        />
                        <Typography variant="h5" gutterBottom>
                          {selectedStudentDetails.name}
                        </Typography>
                      </Box>
                    </Grid>

                    {/* Right Column - Student Information in Two Columns */}
                    <Grid item xs={12} md={8}>
                      <Grid container spacing={3}>
                        {/* First Column */}
                        <Grid item xs={12} md={6}>
                          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <Box>
                              <Typography variant="subtitle2" color="textSecondary">USN</Typography>
                              <Typography variant="body1" gutterBottom sx={{ fontWeight: 'medium' }}>
                                {selectedStudentDetails.usn}
                              </Typography>
                            </Box>
                            <Box>
                              <Typography variant="subtitle2" color="textSecondary">Section</Typography>
                              <Typography variant="body1" gutterBottom sx={{ fontWeight: 'medium' }}>
                                {selectedStudentDetails.section}
                              </Typography>
                            </Box>
                            <Box>
                              <Typography variant="subtitle2" color="textSecondary">College Email</Typography>
                              <Typography variant="body1" gutterBottom sx={{ fontWeight: 'medium' }}>
                                {selectedStudentDetails.collegeEmail}
                              </Typography>
                            </Box>
                          </Box>
                        </Grid>

                        {/* Second Column */}
                        <Grid item xs={12} md={6}>
                          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <Box>
                              <Typography variant="subtitle2" color="textSecondary">Semester</Typography>
                              <Typography variant="body1" gutterBottom sx={{ fontWeight: 'medium' }}>
                                {selectedStudentDetails.semester}
                              </Typography>
                            </Box>
                            <Box>
                              <Typography variant="subtitle2" color="textSecondary">Phone</Typography>
                              <Typography variant="body1" gutterBottom sx={{ fontWeight: 'medium' }}>
                                {selectedStudentDetails.phone}
                              </Typography>
                            </Box>
                            <Box>
                              <Typography variant="subtitle2" color="textSecondary">Personal Email</Typography>
                              <Typography variant="body1" gutterBottom sx={{ fontWeight: 'medium' }}>
                                {selectedStudentDetails.personalEmail}
                              </Typography>
                            </Box>
                          </Box>
                        </Grid>
                      </Grid>
                    </Grid>
                  </Grid>

                  {/* Marks and Attendance Section */}
                  <Box sx={{ mt: 6 }}>
                    <Grid container spacing={4}>
                      {/* Marks Tables */}
                      <Grid item xs={12} md={8}>
                        <Typography variant="h6" gutterBottom>Last Semester Marks</Typography>
                        <Grid container spacing={3}>
                          {/* First Half of Subjects */}
                          <Grid item xs={12} md={6}>
                            <TableContainer 
                              component={Paper} 
                              variant="outlined"
                              sx={{ 
                                height: '100%',
                                '& .MuiTableCell-root': {
                                  fontSize: '1rem',
                                  py: 2
                                }
                              }}
                            >
                              <Table>
                                <TableHead>
                                  <TableRow sx={{ bgcolor: 'primary.light' }}>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Subject</TableCell>
                                    <TableCell align="right" sx={{ fontWeight: 'bold' }}>Marks</TableCell>
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {selectedStudentDetails.lastSemester.subjects
                                    .slice(0, Math.ceil(selectedStudentDetails.lastSemester.subjects.length / 2))
                                    .map((subject) => (
                                      <TableRow key={subject.name}>
                                        <TableCell>{subject.name}</TableCell>
                                        <TableCell 
                                          align="right"
                                          sx={{
                                            color: subject.marks >= 85 ? 'success.main' : 
                                                  subject.marks >= 70 ? 'primary.main' : 'warning.main',
                                            fontWeight: 'medium'
                                          }}
                                        >
                                          {subject.marks}
                                        </TableCell>
                                      </TableRow>
                                    ))}
                                </TableBody>
                              </Table>
                            </TableContainer>
                          </Grid>

                          {/* Second Half of Subjects */}
                          <Grid item xs={12} md={6}>
                            <TableContainer 
                              component={Paper} 
                              variant="outlined"
                              sx={{ 
                                height: '100%',
                                '& .MuiTableCell-root': {
                                  fontSize: '1rem',
                                  py: 2
                                }
                              }}
                            >
                              <Table>
                                <TableHead>
                                  <TableRow sx={{ bgcolor: 'primary.light' }}>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Subject</TableCell>
                                    <TableCell align="right" sx={{ fontWeight: 'bold' }}>Marks</TableCell>
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {selectedStudentDetails.lastSemester.subjects
                                    .slice(Math.ceil(selectedStudentDetails.lastSemester.subjects.length / 2))
                                    .map((subject) => (
                                      <TableRow key={subject.name}>
                                        <TableCell>{subject.name}</TableCell>
                                        <TableCell 
                                          align="right"
                                          sx={{
                                            color: subject.marks >= 85 ? 'success.main' : 
                                                  subject.marks >= 70 ? 'primary.main' : 'warning.main',
                                            fontWeight: 'medium'
                                          }}
                                        >
                                          {subject.marks}
                                        </TableCell>
                                      </TableRow>
                                    ))}
                                </TableBody>
                              </Table>
                            </TableContainer>
                          </Grid>
                        </Grid>
                      </Grid>

                      {/* GPA and Attendance */}
                      <Grid item xs={12} md={4}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, height: '100%' }}>
                          <Paper 
                            sx={{ 
                              p: 4, 
                              textAlign: 'center', 
                              bgcolor: 'primary.light',
                              flex: 1,
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'center'
                            }} 
                            elevation={0}
                          >
                            <Typography variant="h6" gutterBottom>GPA</Typography>
                            <Typography variant="h2" sx={{ fontWeight: 'bold' }}>
                              {selectedStudentDetails.lastSemester.gpa}
                            </Typography>
                          </Paper>
                          <Paper 
                            sx={{ 
                              p: 4, 
                              textAlign: 'center', 
                              bgcolor: 'success.light',
                              flex: 1,
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'center'
                            }} 
                            elevation={0}
                          >
                            <Typography variant="h6" gutterBottom>Attendance</Typography>
                            <Typography variant="h2" sx={{ fontWeight: 'bold' }}>
                              {selectedStudentDetails.lastSemester.attendance}%
                            </Typography>
                          </Paper>
                        </Box>
                      </Grid>
                    </Grid>
                  </Box>

                  {/* Activities Section */}
                  <Box sx={{ mt: 6 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                      <Typography variant="h6">Activities & Achievements</Typography>
                      <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => handleOpenDialog('activity')}
                      >
                        Add Activity
                      </Button>
                    </Box>
                    <Grid container spacing={3}>
                      {selectedStudentDetails.activities.map((activity, index) => (
                        <Grid item xs={12} md={4} key={index}>
                          <Paper
                            sx={{
                              p: 3,
                              height: '100%',
                              display: 'flex',
                              flexDirection: 'column',
                              bgcolor: activity.type === 'Hackathon' ? 'primary.light' :
                                      activity.type === 'Sports' ? 'success.light' :
                                      'info.light',
                              '&:hover': {
                                transform: 'translateY(-4px)',
                                transition: 'transform 0.2s'
                              }
                            }}
                            elevation={2}
                          >
                            <Typography variant="subtitle2" color="textSecondary">
                              {activity.type}
                            </Typography>
                            <Typography variant="h6" gutterBottom>
                              {activity.name}
                            </Typography>
                            <Typography variant="body2">
                              {new Date(activity.date).toLocaleDateString()}
                            </Typography>
                            <Typography variant="body1" sx={{ mt: 'auto', pt: 1, fontWeight: 'medium' }}>
                              {activity.position || activity.achievement}
                            </Typography>
                          </Paper>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                </Paper>
              </Grid>
            </Grid>
          </TabPanel>

          <TabPanel value={activeTab} index={1}>
            {renderStudentsTab()}
          </TabPanel>

          <TabPanel value={activeTab} index={2}>
            {renderPerformanceAnalytics()}
          </TabPanel>

          <TabPanel value={activeTab} index={3}>
            {renderComparativeAnalysis()}
          </TabPanel>

          <TabPanel value={activeTab} index={4}>
            {renderCommunication()}
          </TabPanel>

          <TabPanel value={activeTab} index={5}>
            {/* Add Data Entry Tab */}
            <Grid container spacing={3}>
              {/* Section Filter */}
              <Grid item xs={12}>
                <Paper sx={{ p: 3, mb: 3, maxWidth: '1400px', margin: '0 auto' }}>
                  <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} md={4}>
                      <FormControl fullWidth>
                        <InputLabel>Select Section</InputLabel>
                        <Select
                          value={selectedSection}
                          onChange={(e) => setSelectedSection(e.target.value)}
                          sx={{
                            '& .MuiSelect-select': {
                              display: 'flex',
                              alignItems: 'center',
                              gap: 1
                            }
                          }}
                        >
                          <MenuItem value="all">
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <GroupIcon color="primary" />
                              <Typography>All Sections</Typography>
                            </Box>
                          </MenuItem>
                          {teacherData.sections.map(section => (
                            <MenuItem key={section} value={section}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <GroupIcon color="primary" />
                                <Typography>Section {section}</Typography>
                                <Chip 
                                  size="small" 
                                  label={`${teacherData.students.filter(s => s.section === section).length} students`}
                                  sx={{ ml: 'auto' }}
                                />
                              </Box>
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} md={8}>
                      <Box sx={{ display: 'flex', gap: 2, justifyContent: { xs: 'flex-start', md: 'flex-end' } }}>
                        <Typography variant="body1" color="textSecondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <PersonIcon fontSize="small" />
                          Total Students: {selectedSection === 'all' 
                            ? teacherData.students.length 
                            : teacherData.students.filter(s => s.section === selectedSection).length}
                        </Typography>
                        <Divider orientation="vertical" flexItem />
                        <Typography variant="body1" color="textSecondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <AssessmentIcon fontSize="small" />
                          Average GPA: {(selectedSection === 'all' 
                            ? teacherData.students.reduce((acc, curr) => acc + curr.gpa, 0) / teacherData.students.length 
                            : teacherData.students.filter(s => s.section === selectedSection).reduce((acc, curr) => acc + curr.gpa, 0) / 
                              teacherData.students.filter(s => s.section === selectedSection).length
                          ).toFixed(2)}
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </Paper>
              </Grid>

              <Grid item xs={12}>
                <Paper sx={{ p: 2, maxWidth: '1400px', margin: '0 auto' }}>
                  <Typography variant="h6" gutterBottom>Data Entry</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <Paper
                        variant="outlined"
                        sx={{
                          p: 3,
                          textAlign: 'center',
                          cursor: 'pointer',
                          '&:hover': {
                            bgcolor: 'action.hover'
                          }
                        }}
                        onClick={() => handleOpenDialog('academic')}
                      >
                        <AssessmentIcon sx={{ fontSize: 40, mb: 1, color: 'primary.main' }} />
                        <Typography variant="h6">Academic Record</Typography>
                        <Typography variant="body2" color="textSecondary">
                          Add marks, attendance, and academic documents
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Paper
                        variant="outlined"
                        sx={{
                          p: 3,
                          textAlign: 'center',
                          cursor: 'pointer',
                          '&:hover': {
                            bgcolor: 'action.hover'
                          }
                        }}
                        onClick={() => handleOpenDialog('activity')}
                      >
                        <GroupIcon sx={{ fontSize: 40, mb: 1, color: 'primary.main' }} />
                        <Typography variant="h6">Activity Record</Typography>
                        <Typography variant="body2" color="textSecondary">
                          Add sports, cultural, and technical activities
                        </Typography>
                      </Paper>
                    </Grid>
                  </Grid>
                </Paper>
              </Grid>

              {/* Recent Entries Section */}
              <Grid item xs={12}>
                <Paper sx={{ p: 2, mt: 2, maxWidth: '1400px', margin: '0 auto' }}>
                  <Typography variant="h6" gutterBottom>Recent Entries</Typography>
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Type</TableCell>
                          <TableCell>Student</TableCell>
                          <TableCell>Details</TableCell>
                          <TableCell>Date</TableCell>
                          <TableCell>Documents</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {/* Filter entries based on selected section */}
                        <TableRow>
                          <TableCell>Academic</TableCell>
                          <TableCell>Madhav kumar</TableCell>
                          <TableCell>Mathematics Mid-term</TableCell>
                          <TableCell>{new Date().toLocaleDateString()}</TableCell>
                          <TableCell>
                            <Chip label="2 files" size="small" />
                          </TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Activity</TableCell>
                          <TableCell>Divya p kumar</TableCell>
                          <TableCell>Deadlifting Tournament</TableCell>
                          <TableCell>{new Date().toLocaleDateString()}</TableCell>
                          <TableCell>
                            <Chip label="3 files" size="small" />
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Paper>
              </Grid>
            </Grid>
          </TabPanel>

          <TabPanel value={activeTab} index={6}>
            {renderNotifications()}
          </TabPanel>

          <TabPanel value={activeTab} index={7}>
            {renderSettings()}
          </TabPanel>

          {/* Dialogs */}
          <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
            <DialogTitle>
              {dialogType === 'academic' ? 'Add Academic Record' : 
               dialogType === 'activity' ? 'Add Activity Record' :
               dialogType === 'addStudent' ? 'Add New Student' :
               dialogType === 'editStudent' ? 'Edit Student' : ''}
            </DialogTitle>
            <DialogContent>
              <DialogFormContent />
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCloseDialog}>Cancel</Button>
              <Button onClick={handleFormSubmit} variant="contained" color="primary">
                Save
              </Button>
            </DialogActions>
          </Dialog>
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default TeacherDashboard; 