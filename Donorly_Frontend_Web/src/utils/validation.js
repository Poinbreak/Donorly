// Form validation utilities

export const validation = {
    // Validate phone number (10 digits)
    isValidPhone: (phone) => {
        const phoneRegex = /^[0-9]{10}$/;
        return phoneRegex.test(phone);
    },

    // Validate email
    isValidEmail: (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    // Validate password (min 6 characters)
    isValidPassword: (password) => {
        return password && password.length >= 6;
    },

    // Validate OTP (6 digits)
    isValidOTP: (otp) => {
        const otpRegex = /^[0-9]{6}$/;
        return otpRegex.test(otp);
    },

    // Validate required field
    isRequired: (value) => {
        return value && value.trim().length > 0;
    },
};
