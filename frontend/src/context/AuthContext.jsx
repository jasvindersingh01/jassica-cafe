import React, { createContext, useContext, useState, useEffect } from 'react';
import { adminService } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [adminUser, setAdminUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('jassica_admin_token');
    const user = localStorage.getItem('jassica_admin_user');
    if (token && user) {
      try {
        setAdminUser(JSON.parse(user));
      } catch (e) {
        localStorage.removeItem('jassica_admin_token');
        localStorage.removeItem('jassica_admin_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const res = await adminService.login({ email, password });
    if (res.data && res.data.token) {
      localStorage.setItem('jassica_admin_token', res.data.token);
      localStorage.setItem('jassica_admin_user', JSON.stringify(res.data.user));
      setAdminUser(res.data.user);
      return res.data;
    }
    throw new Error('Authentication failed');
  };

  const logout = () => {
    localStorage.removeItem('jassica_admin_token');
    localStorage.removeItem('jassica_admin_user');
    setAdminUser(null);
  };

  return (
    <AuthContext.Provider value={{ adminUser, login, logout, loading, isAuthenticated: !!adminUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
