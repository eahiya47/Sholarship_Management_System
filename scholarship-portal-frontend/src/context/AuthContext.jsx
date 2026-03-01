import React, { createContext, useState, useEffect } from 'react';
import { isTokenValid, decodeToken } from '../utils/jwtDecode';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [role, setRole] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token && isTokenValid(token)) {
            const decoded = decodeToken(token);
            setUser(decoded.sub);
            // Wait, your backend doesn't put role in the token. We'll have to rely on local storage or another claim. 
            // Assuming localStorage stores role during login.
            const storedRole = localStorage.getItem('role');
            setRole(storedRole);
            setIsAuthenticated(true);
        } else {
            localStorage.removeItem('token');
            localStorage.removeItem('role');
        }
        setLoading(false);
    }, []);

    const login = (token, userRole) => {
        localStorage.setItem('token', token);
        localStorage.setItem('role', userRole || 'STUDENT'); // default fallback
        const decoded = decodeToken(token);
        setUser(decoded?.sub);
        setRole(userRole);
        setIsAuthenticated(true);
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        setUser(null);
        setRole(null);
        setIsAuthenticated(false);
    };

    return (
        <AuthContext.Provider value={{ user, role, isAuthenticated, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
