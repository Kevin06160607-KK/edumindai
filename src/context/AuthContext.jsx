import React, { createContext, useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('edumind_user');
    return saved ? JSON.parse(saved) : {
      name: 'Karthik',
      email: 'student@edumindai.com',
      college: 'KCE Institute of Technology',
      department: 'Computer Science & Engineering',
      year: '3rd Year'
    };
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      localStorage.setItem('edumind_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('edumind_user');
    }
  }, [user]);

  const login = (email, password) => {
    if (email && password) {
      const loggedUser = {
        name: 'Karthik',
        email,
        college: 'KCE Institute of Technology',
        department: 'Computer Science & Engineering',
        year: '3rd Year'
      };
      setUser(loggedUser);
      return { success: true };
    }
    return { success: false, message: 'Invalid credentials' };
  };

  const register = (userData) => {
    const newUser = {
      name: userData.fullName || 'Karthik',
      email: userData.email,
      college: userData.college || 'KCE Institute of Technology',
      department: userData.department || 'Computer Science & Engineering',
      year: userData.year || '3rd Year'
    };
    setUser(newUser);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('edumind_user');
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};