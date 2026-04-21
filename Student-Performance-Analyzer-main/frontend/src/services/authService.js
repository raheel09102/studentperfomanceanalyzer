import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const authService = {
  login: async (email, password, userType) => {
    try {
      console.log('Making login request to:', `${API_URL}/auth/${userType}/login`);
      
      const response = await axios.post(`${API_URL}/auth/${userType}/login`, {
        email,
        password
      });
      
      console.log('Login response data:', response.data);
      
      if (response.data.token) {
        // Store token
        localStorage.setItem('token', response.data.token);
        
        // Store user data
        const userData = response.data.user;
        console.log('Storing user data:', userData);
        localStorage.setItem('userData', JSON.stringify(userData));
        localStorage.setItem('userType', userType);
      }
      
      return response.data;
    } catch (error) {
      console.error('Login error:', error.response?.data || error.message);
      throw error.response?.data || { message: 'Login failed' };
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userData');
    localStorage.removeItem('userType');
    window.location.href = '/login';
  },

  getCurrentUser: () => {
    try {
      const userData = localStorage.getItem('userData');
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Error parsing stored user data:', error);
      return null;
    }
  },

  getUserType: () => {
    return localStorage.getItem('userType') || '';
  },

  isAuthenticated: () => {
    const token = localStorage.getItem('token');
    const userType = localStorage.getItem('userType');
    return !!token && (userType === 'student' || userType === 'teacher');
  }
};

export default authService; 