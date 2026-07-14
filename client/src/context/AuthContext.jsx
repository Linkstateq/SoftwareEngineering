import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getCurrentUser, loginUser, registerUser } from '../api/authApi';

const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(sessionStorage.getItem('devcontext_token')));
  const logout = () => { sessionStorage.removeItem('devcontext_token'); setUser(null); };
  useEffect(() => {
    const restore = async () => { try { setUser(await getCurrentUser()); } catch { logout(); } finally { setLoading(false); } };
    if (sessionStorage.getItem('devcontext_token')) restore(); else setLoading(false);
    window.addEventListener('auth-expired', logout); return () => window.removeEventListener('auth-expired', logout);
  }, []);
  const authenticate = async (action, credentials) => { const data = await action(credentials); sessionStorage.setItem('devcontext_token', data.token); setUser(data.user); return data.user; };
  const value = useMemo(() => ({ user, loading, login: (data) => authenticate(loginUser, data), register: (data) => authenticate(registerUser, data), logout }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
export const useAuth = () => useContext(AuthContext);
