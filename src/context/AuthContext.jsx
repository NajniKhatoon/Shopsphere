import { createContext, useContext, useState } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('shopsphere_user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('shopsphere_user', JSON.stringify(data));
    setUser(data);
    return data;
  };

  const register = async (name, email, password, role, storeName, storeDescription) => {
    const { data } = await api.post('/auth/register', { name, email, password, role, storeName, storeDescription });
    localStorage.setItem('shopsphere_user', JSON.stringify(data));
    setUser(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('shopsphere_user');
    setUser(null);
  };

  const updateProfile = async (updates) => {
    await api.put(`/users/${user._id}/profile`, updates);
    const next = { ...user, name: updates.name ?? user.name, email: updates.email ?? user.email };
    localStorage.setItem('shopsphere_user', JSON.stringify(next));
    setUser(next);
    return next;
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfile, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);