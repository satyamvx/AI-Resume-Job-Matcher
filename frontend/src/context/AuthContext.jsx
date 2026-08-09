import { createContext, useContext, useState } from 'react';
import client from '../api/client';
const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'));
  const save = ({ user: nextUser, accessToken, refreshToken }) => { localStorage.setItem('user', JSON.stringify(nextUser)); localStorage.setItem('accessToken', accessToken); localStorage.setItem('refreshToken', refreshToken); setUser(nextUser); };
  const login = async (payload, endpoint = '/auth/login') => { const { data } = await client.post(endpoint, payload); save(data); };
  const logout = () => { ['user', 'accessToken', 'refreshToken'].forEach((key) => localStorage.removeItem(key)); setUser(null); };
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
};
export const useAuth = () => useContext(AuthContext);
