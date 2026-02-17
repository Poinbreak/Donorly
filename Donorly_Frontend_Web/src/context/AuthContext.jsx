import { createContext, useState, useEffect } from 'react';
import { tokenStorage } from '../utils/tokenStorage';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check for existing auth on mount
    useEffect(() => {
        const storedUser = tokenStorage.getUser();
        const token = tokenStorage.getToken();

        if (storedUser && token) {
            setUser(storedUser);
        }
        setLoading(false);
    }, []);

    // Login function
    const login = (userData, token) => {
        tokenStorage.setToken(token);
        tokenStorage.setUser(userData);
        setUser(userData);
    };

    // Logout function
    const logout = () => {
        tokenStorage.clearAll();
        setUser(null);
    };

    // Update user data
    const updateUser = (userData) => {
        tokenStorage.setUser(userData);
        setUser(userData);
    };

    const value = {
        user,
        login,
        logout,
        updateUser,
        isAuthenticated: !!user,
        loading,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
