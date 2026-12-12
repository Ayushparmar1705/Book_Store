import React, { createContext, useContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [loading, setLoading] = useState(true);

  // Safe decode JWT
  const decodeToken = (t) => {
    if (!t) return null;
    try {
      return jwtDecode(t);
    } catch (e) {
      console.warn("Invalid token:", e);
      return null;
    }
  };

  useEffect(() => {
    const fetchUserProfile = async () => {
      const storedToken = localStorage.getItem('token');
      if (!storedToken) {
        setUser(null);
        setLoading(false);
        return;
      }

      const decoded = decodeToken(storedToken);
      if (!decoded) {
        localStorage.removeItem('token');
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const res = await fetch('http://localhost:8080/users/profile', {
          headers: {
            Authorization: `Bearer ${storedToken}`,
          },
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data);
          setToken(storedToken);
        } else {
          // If profile endpoint fails, use basic decoded token data
          setUser({
            id: decoded.id,
            email: decoded.email,
            role: decoded.role || (decoded.email === 'admin@gmail.com' ? 'admin' : 'user'),
            firstname: decoded.firstname || (decoded.email ? decoded.email.split('@')[0] : 'User')
          });
          setToken(storedToken);
        }
      } catch (err) {
        // Fallback to decoded token
        setUser({
          id: decoded.id,
          email: decoded.email,
          role: decoded.role || 'user',
          firstname: decoded.email ? decoded.email.split('@')[0] : 'User'
        });
        setToken(storedToken);
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  const login = (newToken, userData) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
    if (userData) {
      setUser(userData);
    } else {
      const decoded = decodeToken(newToken);
      if (decoded) {
        setUser({
          id: decoded.id,
          email: decoded.email,
          role: decoded.role || 'user',
          firstname: decoded.firstname || 'User'
        });
      }
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setToken('');
    setUser(null);
  };

  const isAdmin = user?.role === 'admin' || user?.email === 'admin@gmail.com';

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAdmin, loading, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

const defaultAuth = {
  user: null,
  token: '',
  login: () => {},
  logout: () => {},
  isAdmin: false,
  loading: false,
  setUser: () => {}
};

export const useAuth = () => useContext(AuthContext) || defaultAuth;
