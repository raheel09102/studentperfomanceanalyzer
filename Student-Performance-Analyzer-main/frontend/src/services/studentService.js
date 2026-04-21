import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const studentService = {
  getStudentDetails: async () => {
    const token = localStorage.getItem('token');
    const userData = JSON.parse(localStorage.getItem('userData'));
    
    if (!userData || !userData.id) {
      console.error('No user data found in localStorage');
      throw new Error('No user data found');
    }

    console.log('Fetching student details with token:', token);
    console.log('User data from localStorage:', userData);
    
    try {
      const response = await axios.get(`${API_URL}/auth/student/profile`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.data) {
        console.log('Successfully fetched student details:', response.data);
        
        // Add default values if data is missing
        const processedData = {
          ...response.data,
          per: response.data.per || 0,
          attendance: response.data.attendance || 0,
          semesterData: response.data.semesterData || {
            1: { courses: [] },
            2: { courses: [] }
          },
          classAttendance: response.data.classAttendance || []
        };

        console.log('Processed student data:', processedData);
        return processedData;
      }
      
      throw new Error('No data received from server');
    } catch (error) {
      console.error('Error fetching student details:', error);
      console.error('Error response:', error.response?.data);
      console.error('Error status:', error.response?.status);
      throw error.response?.data || { message: 'Could not fetch student details' };
    }
  }
};

export default studentService; 