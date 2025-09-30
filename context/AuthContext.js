'use client';

import { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password, isAdminLogin = false) => {
    // Handle admin login with hardcoded credentials
    if (isAdminLogin) {
      if (email === 'admin@example.com' && password === 'admin1234') {
        const adminUser = {
          email,
          role: 'admin',
          name: 'Admin User'
        };
        setUser(adminUser);
        localStorage.setItem('user', JSON.stringify(adminUser));
        return true;
      }
      return false;
    }
    
    // For regular users, in a real app this would validate with an API
    // For demo, we'll create a simple user object
    const userData = {
      email,
      role: 'company',
      status: 'approved', // This would normally come from the backend
      name: email.split('@')[0]
    };
    
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const register = (userData) => {
    // In a real app, this would send registration data to an API
    // For demo purposes, we'll simulate storing in localStorage
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if user already exists
    const userExists = existingUsers.some(u => u.email === userData.email);
    if (userExists) {
      return { success: false, message: 'User already exists' };
    }
    
    // For companies, set initial approval status to pending
    if (userData.role === 'company') {
      userData.status = 'pending';
    }
    
    // Add user to "database"
    existingUsers.push(userData);
    localStorage.setItem('users', JSON.stringify(existingUsers));
    
    // If admin, auto-login
    if (userData.role === 'admin') {
      login(userData);
      return { success: true };
    }
    
    // For companies, don't auto-login until approved
    return { success: true, message: 'Registration successful. Awaiting admin approval.' };
  };

  const value = {
    user,
    loading,
    login,
    logout,
    register,
    isAdmin: user?.role === 'admin',
    isCompany: user?.role === 'company',
    isApproved: user?.status === 'approved'
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}