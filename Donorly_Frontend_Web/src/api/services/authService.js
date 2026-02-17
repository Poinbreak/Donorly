import axiosInstance from '../axiosConfig';

// Auth API service
export const authService = {
    // Register new user
    register: async (data) => {
        const response = await axiosInstance.post('/auth/register/', {
            phone_number: data.phone_number,
            username: data.username,
            email: data.email,
            password: data.password,
            blood_group: data.blood_group,
        });
        return response.data;
    },

    // Verify OTP
    verifyOTP: async (phoneNumber, otp) => {
        const response = await axiosInstance.post('/auth/verify-otp/', {
            phone_number: phoneNumber,
            otp,
        });
        return response.data;
    },

    // Login
    login: async (phoneNumber, password) => {
        const response = await axiosInstance.post('/auth/login/', {
            phone_number: phoneNumber,
            password,
        });
        return response.data;
    },

    // Get user profile
    getProfile: async () => {
        const response = await axiosInstance.get('/auth/profile/');
        return response.data;
    },

    // Update user profile
    updateProfile: async (data) => {
        const response = await axiosInstance.patch('/auth/profile/', data);
        return response.data;
    },
};
