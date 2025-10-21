import React, { createContext, useContext, useState, useEffect } from 'react';

// Create the context
const AuthContext = createContext(null);

// Custom hook to easily consume the context
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  // Check localStorage for the authToken on component mount
  const [isAuthenticated, setIsAuthenticated] = useState(
    // Check if the token exists in localStorage to determine initial state
    !!localStorage.getItem('authToken')
  );

  // 1. Function to call upon successful login/signup API response
  const login = (token) => {
    localStorage.setItem('authToken', token); // Store the token
    setIsAuthenticated(true);                 // Update the state
  };

  // 2. Function to call on logout
  const logout = () => {
    localStorage.removeItem('authToken'); // Remove the token
    setIsAuthenticated(false);              // Update the state
  };
  
  // Note: For advanced security, you'd add logic here to check if the token is expired.

  const value = {
    isAuthenticated,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};