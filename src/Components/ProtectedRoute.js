import React from 'react';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  const loggedIn = localStorage.getItem('auth_token');

  if (!loggedIn) {
    return <Navigate to="/start" replace />;
  }

  return children;
}
