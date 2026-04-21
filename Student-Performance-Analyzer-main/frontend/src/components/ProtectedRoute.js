import React from 'react';
import { Navigate } from 'react-router-dom';
import authService from '../services/authService';

const ProtectedRoute = ({ children, userType }) => {
  const isAuthenticated = authService.isAuthenticated();
  const currentUserType = authService.getUserType();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (currentUserType !== userType) {
    return <Navigate to={`/${currentUserType}-dashboard`} replace />;
  }

  return children;
};

export default ProtectedRoute; 