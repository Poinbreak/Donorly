// Token storage abstraction layer
// This makes it easy to switch storage mechanisms later (e.g., secure storage, cookies)

export const tokenStorage = {
    // Get auth token
    getToken: () => {
        return localStorage.getItem('authToken');
    },

    // Set auth token
    setToken: (token) => {
        localStorage.setItem('authToken', token);
    },

    // Remove auth token
    removeToken: () => {
        localStorage.removeItem('authToken');
    },

    // Get user data
    getUser: () => {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },

    // Set user data
    setUser: (user) => {
        localStorage.setItem('user', JSON.stringify(user));
    },

    // Remove user data
    removeUser: () => {
        localStorage.removeItem('user');
    },

    // Clear all auth data
    clearAll: () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
    },
};
