import React from 'react';
import { Navigate } from 'react-router-dom';
import Login from '../components/Login';

const LoginPage = () => {
  const isAuthenticated = !!localStorage.getItem('token');

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f8f9fa' }}>
      <Login />
    </div>
  );
};

export default LoginPage;