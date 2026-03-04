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
        // HARDCODED TEST LOGIN
        if (phoneNumber === '9999999999' && password === 'password123') {
            return {
                token: 'm0ck_t0k3n_f0r_t3st1ng',
                user: {
                    id: 999,
                    username: 'testuser',
                    phone_number: '9999999999',
                    email: 'test@donorly.com',
                    first_name: 'Test',
                    last_name: 'User',
                    blood_group: 'O+',
                    availability_status: 'AVAILABLE',
                    hemoglobin_points: 500,
                    is_mobile_verified: true,
                }
            };
        }

        const response = await axiosInstance.post('/auth/login/', {
            phone_number: phoneNumber,
            password,
        });
        return response.data;
    },

    // Get user profile
    getProfile: async () => {
        if (localStorage.getItem('authToken') === 'm0ck_t0k3n_f0r_t3st1ng') {
            return JSON.parse(localStorage.getItem('user'));
        }

        const response = await axiosInstance.get('/auth/profile/');
        return response.data;
    },



    // Update user profile
    updateProfile: async (data) => {
        // HARDCODED MOCK UPDATE
        if (localStorage.getItem('authToken') === 'm0ck_t0k3n_f0r_t3st1ng') {
            const storedUser = JSON.parse(localStorage.getItem('user')) || {};
            const updatedUser = { ...storedUser, ...data };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            return updatedUser;
        }

        const response = await axiosInstance.patch('/auth/profile/', data);
        return response.data;
    },


};
